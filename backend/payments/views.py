import json
import logging
from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.urls import reverse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from rest_framework import viewsets, status as drf_status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Payment
from .serializers import PaymentSerializer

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
            payment = Payment.objects.get(paystack_reference=reference)
            return Response({
                'status': payment.status,
                'is_completed': payment.is_completed,
                'is_failed': payment.status == 'failed',
            })
        except Payment.DoesNotExist:
            return Response({'error': 'Payment not found'}, status=drf_status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=drf_status.HTTP_500_INTERNAL_SERVER_ERROR)


# ─── M-Pesa STK Push Callback ────────────────────────────────────────────────

@csrf_exempt
@require_POST
def mpesa_callback(request):
    """Receive M-Pesa STK Push result callback from Safaricom."""
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        logger.warning('M-Pesa callback: invalid JSON body')
        return JsonResponse({'ResultCode': 1, 'ResultDesc': 'Invalid JSON'}, status=400)

    try:
        stk_callback = data['Body']['stkCallback']
        result_code = stk_callback.get('ResultCode')
        checkout_request_id = stk_callback.get('CheckoutRequestID', '')
    except (KeyError, TypeError):
        logger.warning(f'M-Pesa callback: unexpected structure: {data}')
        return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

    logger.info(f'M-Pesa callback: CheckoutRequestID={checkout_request_id} ResultCode={result_code}')

    try:
        payment = Payment.objects.get(mpesa_checkout_request_id=checkout_request_id)
    except Payment.DoesNotExist:
        logger.warning(f'M-Pesa callback: no payment found for CheckoutRequestID={checkout_request_id}')
        return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

    if payment.status == 'completed':
        return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

    payment.raw_response = stk_callback
    payment.save(update_fields=['raw_response', 'updated_at'])

    if str(result_code) == '0':
        payment.mark_completed()
        logger.info(f'M-Pesa callback: payment {checkout_request_id} marked completed')
    else:
        payment.mark_failed()
        logger.info(
            f'M-Pesa callback: payment {checkout_request_id} failed '
            f'(ResultCode={result_code}, Desc={stk_callback.get("ResultDesc", "")})'
        )

    return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})


# ─── Payment Pending Page ────────────────────────────────────────────────────

def payment_pending(request):
    """
    User-facing waiting screen shown after STK Push is sent.
    Polls /payment/status/<reference>/ until completed or failed.
    """
    reference = request.GET.get('reference', '')
    if not reference:
        return redirect('home')

    try:
        payment = Payment.objects.select_related(
            'cohort_registration__package',
            'tournament_registration__tournament',
            'order',
        ).get(paystack_reference=reference)
    except Payment.DoesNotExist:
        return redirect('home')

    return render(request, 'payment-pending.html', {
        'reference': reference,
        'payment': payment,
    })


# ─── Status JSON (polled by payment-pending.html) ───────────────────────────

def payment_status_json(request, reference):
    try:
        payment = Payment.objects.get(paystack_reference=reference)

        redirect_url = None
        if payment.status == 'completed':
            if payment.cohort_registration_id:
                redirect_url = reverse('registration-success', kwargs={'pk': payment.cohort_registration_id})
            elif payment.tournament_registration_id:
                redirect_url = reverse('tournament-register-success', kwargs={'pk': payment.tournament_registration_id})
            elif payment.order_id:
                redirect_url = reverse('shop-order-success', kwargs={'pk': payment.order_id})

        return JsonResponse({
            'status': payment.status,
            'is_completed': payment.status == 'completed',
            'is_failed': payment.status == 'failed',
            'redirect_url': redirect_url,
        })
    except Payment.DoesNotExist:
        return JsonResponse({'status': 'not_found'}, status=404)
