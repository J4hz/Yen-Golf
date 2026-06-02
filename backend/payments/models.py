from django.db import models
from django.utils import timezone
import uuid


class Payment(models.Model):
    PAYMENT_TYPE_CHOICES = [
        ('cohort', 'Cohort Registration'),
        ('tournament', 'Tournament Registration'),
        ('shop', 'Shop Order'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
        ('refunded', 'Refunded'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    payment_type = models.CharField(max_length=20, choices=PAYMENT_TYPE_CHOICES)

    cohort_registration = models.ForeignKey(
        'cohorts.CohortRegistration',
        on_delete=models.CASCADE,
        null=True, blank=True,
        related_name='payments'
    )
    tournament_registration = models.ForeignKey(
        'tournaments.TournamentRegistration',
        on_delete=models.CASCADE,
        null=True, blank=True,
        related_name='payments'
    )
    order = models.ForeignKey(
        'shop.Order',
        on_delete=models.CASCADE,
        null=True, blank=True,
        related_name='payments'
    )

    amount_kes = models.IntegerField(help_text="Payment amount in Kenyan Shillings")
    phone_number = models.CharField(max_length=20, blank=True)

    paystack_reference = models.CharField(max_length=100, unique=True)
    mpesa_checkout_request_id = models.CharField(max_length=200, blank=True)

    status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='pending')
    raw_response = models.JSONField(default=dict, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['paystack_reference']),
            models.Index(fields=['mpesa_checkout_request_id'], name='payments_pa_mpesa_cr_idx'),
            models.Index(fields=['status']),
            models.Index(fields=['payment_type']),
        ]

    def __str__(self):
        return f"{self.payment_type.title()} Payment - KES {self.amount_kes}"

    @property
    def is_completed(self):
        return self.status == 'completed'

    @property
    def registration_object(self):
        if self.cohort_registration_id:
            return self.cohort_registration
        if self.tournament_registration_id:
            return self.tournament_registration
        if self.order_id:
            return self.order
        return None

    def mark_completed(self):
        self.status = 'completed'
        self.completed_at = timezone.now()
        self.save(update_fields=['status', 'completed_at', 'updated_at'])

        if self.cohort_registration_id:
            self.cohort_registration.payment_status = 'completed'
            self.cohort_registration.save(update_fields=['payment_status'])
        if self.tournament_registration_id:
            self.tournament_registration.payment_status = 'completed'
            self.tournament_registration.save(update_fields=['payment_status'])
        if self.order_id:
            self.order.payment_status = 'completed'
            self.order.status = 'paid'
            self.order.save(update_fields=['payment_status', 'status', 'updated_at'])

        try:
            from core.email import send_receipt_cohort, send_receipt_tournament, send_receipt_order
            if self.cohort_registration_id:
                send_receipt_cohort(self.cohort_registration)
            if self.tournament_registration_id:
                send_receipt_tournament(self.tournament_registration)
            if self.order_id:
                send_receipt_order(self.order)
        except Exception as e:
            import logging
            logging.getLogger(__name__).warning(f"Receipt email failed after payment completion: {e}")

    def mark_failed(self):
        self.status = 'failed'
        self.save(update_fields=['status', 'updated_at'])

        if self.cohort_registration_id:
            self.cohort_registration.payment_status = 'failed'
            self.cohort_registration.save(update_fields=['payment_status'])
        if self.tournament_registration_id:
            self.tournament_registration.payment_status = 'failed'
            self.tournament_registration.save(update_fields=['payment_status'])
        if self.order_id:
            self.order.payment_status = 'failed'
            self.order.save(update_fields=['payment_status', 'updated_at'])
