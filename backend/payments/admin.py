from django.contrib import admin
from unfold.admin import ModelAdmin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(ModelAdmin):
    list_display = ['payment_type', 'amount_kes', 'phone_number', 'status', 'paystack_reference', 'created_at']
    list_filter = ['payment_type', 'status', 'created_at']
    search_fields = ['paystack_reference', 'phone_number']
    ordering = ['-created_at']
    readonly_fields = ['id', 'paystack_reference', 'raw_response', 'created_at', 'updated_at', 'completed_at']

    fieldsets = (
        ('Payment Information', {
            'fields': ('id', 'payment_type', 'amount_kes', 'phone_number', 'status')
        }),
        ('Related Registration', {
            'fields': ('cohort_registration', 'tournament_registration', 'order'),
            'description': 'Automatically linked based on payment type'
        }),
        ('Paystack Details', {
            'fields': ('paystack_reference',)
        }),
        ('Response Data', {
            'fields': ('raw_response',),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'completed_at'),
            'classes': ('collapse',)
        }),
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
