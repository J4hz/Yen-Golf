import csv
from django.conf import settings
from django.http import HttpResponse
from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse
from django import forms
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Tournament, TournamentRegistration
from .serializers import (
    TournamentSerializer,
    TournamentRegistrationSerializer,
    TournamentRegistrationCreateSerializer,
)


# ─── REST API ViewSets ───────────────────────────────────────────────────────

class TournamentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tournament.objects.filter(is_active=True)
    serializer_class = TournamentSerializer

    @action(detail=True, methods=['get'])
    def tee_slots(self, request, pk=None):
        tournament = self.get_object()
        return Response({
            'tournament_id': tournament.id,
            'tee_time_slots': tournament.get_tee_time_slots(),
        })


class TournamentRegistrationViewSet(viewsets.ModelViewSet):
    queryset = TournamentRegistration.objects.all()
    serializer_class = TournamentRegistrationSerializer

    def get_serializer_class(self):
        if self.action == 'create':
            return TournamentRegistrationCreateSerializer
        return TournamentRegistrationSerializer


# ─── Registration Form ───────────────────────────────────────────────────────

class TournamentRegistrationForm(forms.ModelForm):
    class Meta:
        model = TournamentRegistration
        fields = [
            'full_name', 'email', 'phone_number', 'company', 'handicap',
            'category', 'desired_tee_time', 'group_type',
            'partner_1_name', 'partner_1_handicap',
            'partner_2_name', 'partner_2_handicap',
            'partner_3_name', 'partner_3_handicap',
            'dietary_requirements', 'additional_notes',
        ]
        widgets = {
            'full_name':     forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Full name'}),
            'email':         forms.EmailInput(attrs={'class': 'form-input', 'placeholder': 'your@email.com'}),
            'phone_number':  forms.TextInput(attrs={'class': 'form-input', 'placeholder': '+254XXXXXXXXX or 07XXXXXXXX'}),
            'company':       forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Company / Organisation'}),
            'handicap':      forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'e.g. 18 or 24.3'}),
            'category':      forms.Select(attrs={'class': 'form-select'}),
            'desired_tee_time': forms.Select(attrs={'class': 'form-select', 'id': 'id_desired_tee_time'}),
            'group_type':    forms.Select(attrs={'class': 'form-select', 'id': 'id_group_type'}),
            'partner_1_name':     forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Partner 1 name'}),
            'partner_1_handicap': forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Handicap'}),
            'partner_2_name':     forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Partner 2 name'}),
            'partner_2_handicap': forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Handicap'}),
            'partner_3_name':     forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Partner 3 name'}),
            'partner_3_handicap': forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Handicap'}),
            'dietary_requirements': forms.Textarea(attrs={'class': 'form-textarea', 'rows': 2, 'placeholder': 'Any dietary requirements?'}),
            'additional_notes':     forms.Textarea(attrs={'class': 'form-textarea', 'rows': 3, 'placeholder': 'Any special requests or questions?'}),
        }

    def __init__(self, *args, tournament=None, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['company'].required = False
        self.fields['handicap'].required = False
        self.fields['dietary_requirements'].required = False
        self.fields['additional_notes'].required = False
        self.fields['partner_1_name'].required = False
        self.fields['partner_1_handicap'].required = False
        self.fields['partner_2_name'].required = False
        self.fields['partner_2_handicap'].required = False
        self.fields['partner_3_name'].required = False
        self.fields['partner_3_handicap'].required = False

        if tournament:
            slots = tournament.get_tee_time_slots()
            if slots:
                choices = [('', 'Select a tee time')] + [(s, s) for s in slots]
            else:
                choices = [('', 'No tee times configured')]
            self.fields['desired_tee_time'].widget = forms.Select(
                choices=choices,
                attrs={'class': 'form-select', 'id': 'id_desired_tee_time'},
            )
            self.fields['desired_tee_time'].required = bool(slots)


# ─── Page Views ──────────────────────────────────────────────────────────────

def tournament_register(request, pk):
    tournament = get_object_or_404(Tournament, pk=pk, is_active=True)

    if request.method == 'POST':
        form = TournamentRegistrationForm(request.POST, tournament=tournament)
        if form.is_valid():
            reg = form.save(commit=False)
            reg.tournament = tournament
            reg.payment_status = 'pending'
            reg.save()
            tournament.current_participants += 1
            tournament.save(update_fields=['current_participants'])

            if getattr(settings, 'MPESA_CONSUMER_KEY', ''):
                from payments.daraja import DarajaService
                from payments.models import Payment
                try:
                    reference = DarajaService.generate_reference('tournament')
                    base_url = getattr(settings, 'SITE_BASE_URL', 'http://localhost:8000').rstrip('/')
                    callback_url = f'{base_url}/api/payments/mpesa/callback/'
                    result = DarajaService.stk_push(
                        phone=reg.phone_number,
                        amount=tournament.entry_fee,
                        reference=reference,
                        description='Golf Event',
                        callback_url=callback_url,
                    )
                    if result['success']:
                        Payment.objects.create(
                            payment_type='tournament',
                            amount_kes=tournament.entry_fee,
                            phone_number=reg.phone_number,
                            paystack_reference=reference,
                            mpesa_checkout_request_id=result['checkout_request_id'],
                            tournament_registration=reg,
                        )
                        reg.paystack_reference = reference
                        reg.payment_status = 'processing'
                        reg.save(update_fields=['paystack_reference', 'payment_status'])
                        return redirect(f"{reverse('payment-pending')}?reference={reference}")
                except Exception as e:
                    import logging
                    logging.getLogger(__name__).warning(f'Daraja STK Push failed: {e}')

            return redirect('tournament-register-success', pk=reg.pk)
    else:
        form = TournamentRegistrationForm(tournament=tournament)

    return render(request, 'tournament-register.html', {
        'form': form,
        'tournament': tournament,
    })


def tournament_register_success(request, pk):
    reg = get_object_or_404(TournamentRegistration, pk=pk)
    return render(request, 'tournament-register-success.html', {'registration': reg})


def download_tournament_tee_sheet(request, pk):
    tournament = get_object_or_404(Tournament, pk=pk)
    qs = (
        TournamentRegistration.objects
        .filter(tournament=tournament)
        .select_related('tournament')
        .order_by('desired_tee_time', 'created_at')
    )

    response = HttpResponse(content_type='text/csv')
    safe_name = tournament.name.replace(' ', '-').lower()
    response['Content-Disposition'] = f'attachment; filename="tee-sheet-{safe_name}.csv"'
    writer = csv.writer(response)

    writer.writerow([
        'Tee Time', 'Group', 'Full Name', 'Handicap', 'Phone', 'Email',
        'Company', 'Group Type', 'Partners', 'Payment Status',
    ])

    from collections import defaultdict
    buckets = defaultdict(list)
    for reg in qs:
        key = reg.desired_tee_time.strftime('%H:%M') if reg.desired_tee_time else 'Unassigned'
        buckets[key].append(reg)

    def bucket_sort(k):
        return '99:99' if k == 'Unassigned' else k

    for tee_key in sorted(buckets.keys(), key=bucket_sort):
        regs = buckets[tee_key]
        writer.writerow([f'--- {tee_key} ---', '', '', '', '', '', '', '', '', ''])

        complete_groups = [r for r in regs if r.group_type != 'individual']
        individuals = [r for r in regs if r.group_type == 'individual']

        group_num = 1
        for reg in complete_groups:
            partners_str = '; '.join(
                f"{p['name']} ({p['handicap']})" if p['handicap'] else p['name']
                for p in reg.partners
            )
            writer.writerow([
                tee_key, f'Group {group_num}', reg.full_name, reg.handicap or '',
                reg.phone_number, reg.email, reg.company or '',
                reg.get_group_type_display(), partners_str, reg.get_payment_status_display(),
            ])
            group_num += 1

        for i in range(0, len(individuals), 4):
            batch = individuals[i:i + 4]
            for j, reg in enumerate(batch):
                writer.writerow([
                    tee_key if j == 0 else '',
                    f'Group {group_num}' if j == 0 else '',
                    reg.full_name, reg.handicap or '', reg.phone_number,
                    reg.email, reg.company or '', 'Individual (auto-grouped)',
                    '', reg.get_payment_status_display(),
                ])
            group_num += 1

        writer.writerow([])

    return response
