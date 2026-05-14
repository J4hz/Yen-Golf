import json
import logging
from django.contrib import messages
from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404, redirect
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from rest_framework import viewsets, status as drf_status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response

from .models import Payment
from .serializers import PaymentSerializer
from .paystack import PaystackService

logger = logging.getLogger(__name__)


# ─── REST API ViewSets ───────────────────────────────────────────────────────

class PaymentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer

    def get_queryset(self):
        qs = Payment.objects.all()
        if t := self.request.query_params.get('type'):
            qs = qs.filter(payment_type=t)
        if s := self.request.query_params.get('status'):
            qs = qs.filter(status=s)
        return qs

    @action(detail=False, methods=['get'])
    def check_status(self, request):
        reference = request.query_params.get('reference')
        if not reference:
            return Response({'error': 'reference is required'}, status=drf_status.HTTP_400_BAD_REQUEST)
        try:
            result = PaystackService.verify(reference)
            return Response(result)
        except Exception as e:
            return Response({'error': str(e)}, status=drf_status.HTTP_500_INTERNAL_SERVER_ERROR)


# ─── Paystack Webhook ────────────────────────────────────────────────────────

@csrf_exempt
@require_POST
def paystack_webhook(request):
    """Receive and verify Paystack event webhooks."""
    signature = request.headers.get('X-Paystack-Signature', '')
    if not PaystackService.verify_webhook_signature(request.body, signature):
        logger.warning('Paystack webhook: invalid signature')
        return JsonResponse({'status': 'invalid signature'}, status=400)

    try:
        event = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'status': 'invalid JSON'}, status=400)

    if event.get('event') == 'charge.success':
        reference = event.get('data', {}).get('reference', '')
        try:
            payment = Payment.objects.get(paystack_reference=reference)
            if payment.status != 'completed':
                payment.raw_response = event.get('data', {})
                payment.mark_completed()
                logger.info(f'Paystack webhook: payment {reference} marked completed')
        except Payment.DoesNotExist:
            logger.warning(f'Paystack webhook: payment {reference} not found')

    return JsonResponse({'status': 'ok'})


# ─── Paystack Callback (redirect from Paystack after payment) ────────────────

def paystack_callback(request):
    """
    Paystack redirects here after payment with ?reference=xxx.
    Verify the transaction and redirect to the appropriate success/failure page.
    """
    reference = request.GET.get('reference') or request.GET.get('trxref')
    if not reference:
        messages.error(request, 'Payment reference missing. Please contact us if you were charged.')
        return redirect('contact')

    try:
        payment = Payment.objects.get(paystack_reference=reference)
    except Payment.DoesNotExist:
        messages.error(request, 'Payment record not found. Please contact us.')
        return redirect('contact')

    # Only verify if not already completed (handles page refresh)
    if payment.status != 'completed':
        result = PaystackService.verify(reference)
        if result['success']:
            payment.raw_response = result
            payment.mark_completed()
        else:
            payment.mark_failed()
            messages.error(request, 'Payment was not completed. Please try again or contact us.')
            return redirect('contact')

    # Redirect to the correct success page based on payment type
    if payment.cohort_registration_id:
        return redirect('registration-success', pk=payment.cohort_registration_id)
    if payment.tournament_registration_id:
        return redirect('tournament-register-success', pk=payment.tournament_registration_id)
    if payment.order_id:
        return redirect('shop-order-success', pk=payment.order_id)

    return redirect('home')


# ─── Legacy status JSON (kept for any existing pending screens) ──────────────

def payment_status_json(request, reference):
    try:
        payment = Payment.objects.get(paystack_reference=reference)
        return JsonResponse({
            'status': payment.status,
            'is_completed': payment.status == 'completed',
            'is_failed': payment.status == 'failed',
        })
    except Payment.DoesNotExist:
        return JsonResponse({'status': 'not_found'}, status=404)
