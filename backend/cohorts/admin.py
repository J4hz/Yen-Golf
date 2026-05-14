import csv
from django.contrib import admin
from django.http import HttpResponse
from unfold.admin import ModelAdmin
from .models import CohortPackage, CohortRegistration


def export_all_registrations(modeladmin, request, queryset):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="cohort-registrations.csv"'
    writer = csv.writer(response)
    writer.writerow([
        'Registration ID', 'Full Name', 'Email', 'Phone', 'Company', 'Profession',
        'Package', 'Preferred Day', 'Payment Status', 'Amount Paid (KES)',
        'Referral Source', 'Additional Notes', 'Registered On',
    ])
    for reg in queryset.select_related('package').order_by('preferred_day', 'created_at'):
        writer.writerow([
            str(reg.id), reg.full_name, reg.email, reg.phone_number,
            reg.company, reg.profession, str(reg.package), reg.preferred_day,
            reg.get_payment_status_display(), reg.amount_paid,
            reg.get_referral_source_display() if reg.referral_source else '',
            reg.additional_notes,
            reg.created_at.strftime('%Y-%m-%d %H:%M'),
        ])
    return response

export_all_registrations.short_description = "Export All Registrations (CSV)"


@admin.register(CohortPackage)
class CohortPackageAdmin(ModelAdmin):
    list_display = ['name', 'package_type', 'location', 'price_kes', 'current_cohort_number', 'is_active']
    list_filter = ['package_type', 'is_active', 'start_date']
    search_fields = ['name', 'location', 'description']
    ordering = ['package_type', 'start_date']
    readonly_fields = ['created_at', 'updated_at']

    fieldsets = (
        ('Basic Information', {'fields': ('name', 'package_type', 'location', 'description')}),
        ('Cohort Details', {'fields': ('current_cohort_number', 'start_date', 'end_date', 'days_available', 'slots_per_day')}),
        ('Pricing', {'fields': ('price_kes',)}),
        ('Media', {'fields': ('image',)}),
        ('Settings', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(CohortRegistration)
class CohortRegistrationAdmin(ModelAdmin):
    list_display = ['full_name', 'email', 'package', 'preferred_day', 'payment_status', 'created_at']
    list_filter = ['payment_status', 'package', 'preferred_day', 'created_at']
    search_fields = ['full_name', 'email', 'phone_number', 'company']
    ordering = ['preferred_day', 'created_at']
    readonly_fields = ['id', 'created_at', 'updated_at']
    actions = [export_all_registrations]

    fieldsets = (
        ('Registration', {'fields': ('id', 'package', 'full_name', 'email', 'phone_number')}),
        ('Personal Details', {'fields': ('company', 'profession', 'referral_source', 'preferred_day')}),
        ('Payment', {'fields': ('payment_status', 'paystack_reference', 'amount_paid')}),
        ('Notes', {'fields': ('additional_notes',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )
