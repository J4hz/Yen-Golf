from django.conf import settings
from django.http import HttpResponse
from django.shortcuts import render, redirect
from django.urls import reverse
from django import forms
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import CohortPackage, CohortRegistration
from .serializers import (
    CohortPackageSerializer, CohortRegistrationSerializer,
    CohortRegistrationCreateSerializer,
)


# ─── REST API ViewSets ───────────────────────────────────────────────────────

class CohortPackageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CohortPackage.objects.filter(is_active=True)
    serializer_class = CohortPackageSerializer

    @action(detail=True, methods=['get'])
    def available_slots(self, request, pk=None):
        package = self.get_object()
        days = [d.strip() for d in package.days_available.split(',')]
        return Response({
            'package_id': package.id,
            'package_name': package.name,
            'slots_per_day': package.slots_per_day,
            'available_slots': {day: package.get_available_slots(day) for day in days},
        })


class CohortRegistrationViewSet(viewsets.ModelViewSet):
    queryset = CohortRegistration.objects.all()
    serializer_class = CohortRegistrationSerializer

    def get_serializer_class(self):
        if self.action == 'create':
            return CohortRegistrationCreateSerializer
        return CohortRegistrationSerializer


# ─── Registration Form ───────────────────────────────────────────────────────

class CohortRegistrationForm(forms.ModelForm):
    class Meta:
        model = CohortRegistration
        fields = [
            'package', 'full_name', 'email', 'phone_number',
            'preferred_day', 'company', 'profession', 'referral_source', 'additional_notes',
        ]
        widgets = {
            'package':       forms.Select(attrs={'class': 'form-select', 'id': 'id_package'}),
            'full_name':     forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Full name'}),
            'email':         forms.EmailInput(attrs={'class': 'form-input', 'placeholder': 'your@email.com'}),
            'phone_number':  forms.TextInput(attrs={'class': 'form-input', 'placeholder': '+254XXXXXXXXX or 07XXXXXXXX'}),
            'preferred_day': forms.Select(attrs={'class': 'form-select'}),
            'company':       forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Company name'}),
            'profession':    forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Your profession'}),
            'referral_source': forms.Select(attrs={'class': 'form-select'}),
            'additional_notes': forms.Textarea(attrs={'class': 'form-textarea', 'rows': 3, 'placeholder': 'Any special requirements or questions...'}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['package'].queryset = CohortPackage.objects.filter(is_active=True)
        self.fields['preferred_day'].widget.choices = [
            ('', 'Select a day'),
            ('Saturday', 'Saturday'),
            ('Sunday', 'Sunday'),
        ]
        self.fields['company'].required = False
        self.fields['profession'].required = False
        self.fields['referral_source'].required = False
        self.fields['additional_notes'].required = False


def cohort_signup(request):
    packages = CohortPackage.objects.filter(is_active=True)
    if request.method == 'POST':
        form = CohortRegistrationForm(request.POST)
        if form.is_valid():
            registration = form.save(commit=False)
            registration.payment_status = 'pending'
            registration.save()

            if getattr(settings, 'PAYSTACK_SECRET_KEY', ''):
                from payments.paystack import PaystackService
                from payments.models import Payment
                try:
                    reference = PaystackService.generate_reference('cohort')
                    callback_url = request.build_absolute_uri(reverse('paystack-callback'))
                    result = PaystackService.initialize(
                        email=registration.email,
                        amount_kes=registration.package.price_kes,
                        reference=reference,
                        callback_url=callback_url,
                        metadata={
                            'payment_type': 'cohort',
                            'registration_id': str(registration.pk),
                            'package': registration.package.name,
                        },
                    )
                    if result['success']:
                        Payment.objects.create(
                            payment_type='cohort',
                            amount_kes=registration.package.price_kes,
                            phone_number=registration.phone_number,
                            paystack_reference=reference,
                            cohort_registration=registration,
                        )
                        registration.paystack_reference = reference
                        registration.payment_status = 'processing'
                        registration.save(update_fields=['paystack_reference', 'payment_status'])
                        return redirect(result['authorization_url'])
                except Exception as e:
                    import logging
                    logging.getLogger(__name__).warning(f'Paystack init failed: {e}')

            return redirect('registration-success', pk=registration.pk)
    else:
        form = CohortRegistrationForm()
    return render(request, 'cohort-signup.html', {'form': form, 'packages': packages})


def registration_success(request, pk):
    try:
        registration = CohortRegistration.objects.get(pk=pk)
    except CohortRegistration.DoesNotExist:
        registration = None
    return render(request, 'registration-success.html', {'registration': registration})
