import csv
from django.contrib import admin
from django.http import HttpResponse
from django.urls import reverse
from django.utils.html import format_html
from unfold.admin import ModelAdmin
from .models import Tournament, TournamentRegistration


def download_tee_sheet(modeladmin, request, queryset):
    """Export a grouped tee sheet for selected tournaments."""
    from collections import defaultdict

    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="tournament-tee-sheet.csv"'
    writer = csv.writer(response)
    writer.writerow([
        'Tournament', 'Tee Time', 'Group', 'Full Name', 'Handicap',
        'Phone', 'Email', 'Company', 'Group Type', 'Partners', 'Payment Status',
    ])

    for tournament in queryset.prefetch_related('registrations'):
        writer.writerow([f'=== {tournament.name} — {tournament.date} ==='] + [''] * 10)
        regs = list(
            tournament.registrations.order_by('desired_tee_time', 'created_at')
        )
        buckets = defaultdict(list)
        for reg in regs:
            key = reg.desired_tee_time.strftime('%H:%M') if reg.desired_tee_time else 'Unassigned'
            buckets[key].append(reg)

        for tee_key in sorted(buckets.keys(), key=lambda k: '99:99' if k == 'Unassigned' else k):
            bucket_regs = buckets[tee_key]
            writer.writerow(['', f'--- {tee_key} ---'] + [''] * 9)
            complete = [r for r in bucket_regs if r.group_type != 'individual']
            individuals = [r for r in bucket_regs if r.group_type == 'individual']
            group_num = 1
            for reg in complete:
                partners_str = '; '.join(
                    f"{p['name']} ({p['handicap']})" if p['handicap'] else p['name']
                    for p in reg.partners
                )
                writer.writerow([
                    tournament.name, tee_key, f'Group {group_num}',
                    reg.full_name, reg.handicap or '', reg.phone_number,
                    reg.email, reg.company or '', reg.get_group_type_display(),
                    partners_str, reg.get_payment_status_display(),
                ])
                group_num += 1
            for i in range(0, len(individuals), 4):
                batch = individuals[i:i + 4]
                for j, reg in enumerate(batch):
                    writer.writerow([
                        tournament.name if j == 0 else '',
                        tee_key if j == 0 else '',
                        f'Group {group_num}' if j == 0 else '',
                        reg.full_name, reg.handicap or '', reg.phone_number,
                        reg.email, reg.company or '', 'Individual (auto-grouped)',
                        '', reg.get_payment_status_display(),
                    ])
                group_num += 1
        writer.writerow([])
    return response

download_tee_sheet.short_description = "Download Tee Sheet (CSV)"


def export_registrations(modeladmin, request, queryset):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="tournament-registrations.csv"'
    writer = csv.writer(response)
    writer.writerow([
        'ID', 'Tournament', 'Full Name', 'Email', 'Phone', 'Company',
        'Handicap', 'Category', 'Tee Time', 'Group Type',
        'Partner 1', 'Partner 2', 'Partner 3',
        'Payment Status', 'Amount Paid', 'Registered On',
    ])
    for reg in queryset.select_related('tournament').order_by('tournament', 'desired_tee_time'):
        writer.writerow([
            str(reg.id), reg.tournament.name, reg.full_name, reg.email,
            reg.phone_number, reg.company or '', reg.handicap or '',
            reg.get_category_display(),
            reg.desired_tee_time.strftime('%H:%M') if reg.desired_tee_time else '',
            reg.get_group_type_display(),
            reg.partner_1_name or '', reg.partner_2_name or '', reg.partner_3_name or '',
            reg.get_payment_status_display(), reg.amount_paid,
            reg.created_at.strftime('%Y-%m-%d %H:%M'),
        ])
    return response

export_registrations.short_description = "Export Registrations (CSV)"


@admin.register(Tournament)
class TournamentAdmin(ModelAdmin):
    list_display = ['name', 'date', 'location', 'entry_fee', 'current_participants', 'max_participants', 'is_active']
    list_filter = ['is_active', 'date', 'handicap_required']
    search_fields = ['name', 'location', 'description']
    ordering = ['date']
    readonly_fields = ['created_at', 'updated_at']
    actions = [download_tee_sheet]

    fieldsets = (
        ('Basic Information', {'fields': ('name', 'description', 'date', 'location', 'format')}),
        ('Registration Settings', {'fields': ('entry_fee', 'max_participants', 'current_participants', 'registration_deadline', 'is_registration_open', 'handicap_required')}),
        ('Tee Time Configuration', {
            'fields': ('tee_start_time', 'tee_end_time', 'tee_interval_minutes'),
            'description': 'Set start/end times and interval to generate selectable tee time slots for registrants.',
        }),
        ('Contact Information', {'fields': ('contact_person', 'contact_phone', 'contact_email')}),
        ('Media', {'fields': ('image',)}),
        ('Settings', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(TournamentRegistration)
class TournamentRegistrationAdmin(ModelAdmin):
    list_display = ['full_name', 'email', 'tournament', 'desired_tee_time', 'group_type', 'payment_status', 'created_at']
    list_filter = ['payment_status', 'tournament', 'group_type', 'category', 'created_at']
    search_fields = ['full_name', 'email', 'phone_number', 'company']
    ordering = ['desired_tee_time', 'created_at']
    readonly_fields = ['id', 'created_at', 'updated_at']
    actions = [export_registrations]

    fieldsets = (
        ('Registration', {'fields': ('id', 'tournament', 'full_name', 'email', 'phone_number')}),
        ('Personal Details', {'fields': ('company', 'handicap', 'category')}),
        ('Tee Time & Group', {'fields': ('desired_tee_time', 'group_type')}),
        ('Playing Partners', {'fields': (
            'partner_1_name', 'partner_1_handicap',
            'partner_2_name', 'partner_2_handicap',
            'partner_3_name', 'partner_3_handicap',
        )}),
        ('Special Requirements', {'fields': ('dietary_requirements', 'additional_notes')}),
        ('Payment', {'fields': ('payment_status', 'paystack_reference', 'amount_paid')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )
