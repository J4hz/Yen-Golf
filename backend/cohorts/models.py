from django.db import models
from django.core.validators import RegexValidator
import uuid


class CohortPackage(models.Model):
    PACKAGE_CHOICES = [
        ('windsor', 'Windsor Golf Hotel'),
        ('golf_park', 'Golf Park Kenya'),
        ('corporate', 'Corporate Package'),
    ]

    name = models.CharField(max_length=200)
    package_type = models.CharField(max_length=20, choices=PACKAGE_CHOICES)
    location = models.CharField(max_length=200)
    price_kes = models.IntegerField(help_text="Price in Kenyan Shillings")
    current_cohort_number = models.IntegerField()
    start_date = models.DateField()
    end_date = models.DateField()
    days_available = models.CharField(max_length=50, help_text="Available days, e.g. 'Saturday, Sunday'")
    slots_per_day = models.IntegerField(default=12, help_text="Maximum slots per day")
    description = models.TextField()
    image = models.ImageField(upload_to='packages/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['package_type', 'start_date']

    def __str__(self):
        return f"{self.name} - Cohort {self.current_cohort_number}"

    def get_available_slots(self, day):
        registrations = CohortRegistration.objects.filter(
            package=self,
            preferred_day=day,
            payment_status='completed'
        ).count()
        return max(0, self.slots_per_day - registrations)

    def is_day_full(self, day):
        return self.get_available_slots(day) <= 0


class CohortRegistration(models.Model):
    PAYMENT_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]

    REFERRAL_CHOICES = [
        ('social_media', 'Social Media'),
        ('friend', 'Friend/Colleague'),
        ('website', 'Website'),
        ('email', 'Email Newsletter'),
        ('event', 'Event'),
        ('other', 'Other'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    package = models.ForeignKey(CohortPackage, on_delete=models.CASCADE)
    full_name = models.CharField(max_length=200)
    email = models.EmailField()

    phone_regex = RegexValidator(
        regex=r'^\+?254\d{9}$|^0\d{9}$',
        message="Enter a valid Kenyan phone number: +254XXXXXXXXX or 07XXXXXXXX"
    )
    phone_number = models.CharField(validators=[phone_regex], max_length=15)

    company = models.CharField(max_length=200, blank=True)
    profession = models.CharField(max_length=200, blank=True)
    referral_source = models.CharField(max_length=20, choices=REFERRAL_CHOICES, blank=True)
    preferred_day = models.CharField(max_length=20, help_text="Preferred training day")

    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='pending')
    paystack_reference = models.CharField(max_length=100, blank=True, null=True)
    amount_paid = models.IntegerField(default=0, help_text="Amount paid in KES")

    additional_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.full_name} - {self.package.name}"

    @property
    def is_paid(self):
        return self.payment_status == 'completed'
