from django.db import models
from django.core.validators import RegexValidator
from django.utils import timezone
import uuid
from datetime import datetime, timedelta


class Tournament(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    date = models.DateField()
    location = models.CharField(max_length=200)
    entry_fee = models.IntegerField(help_text="Entry fee in KES")
    max_participants = models.IntegerField(default=100)
    current_participants = models.IntegerField(default=0)
    image = models.ImageField(upload_to='tournaments/', blank=True, null=True)
    format = models.CharField(max_length=100, blank=True, help_text="e.g. Stroke Play, Stableford, Scramble")
    handicap_required = models.BooleanField(default=False)
    registration_deadline = models.DateField(blank=True, null=True)
    is_registration_open = models.BooleanField(default=True)
    contact_person = models.CharField(max_length=200, blank=True)
    contact_phone = models.CharField(max_length=20, blank=True)
    contact_email = models.EmailField(blank=True)
    is_active = models.BooleanField(default=True)

    # Tee time configuration
    tee_start_time = models.TimeField(
        blank=True, null=True,
        help_text="First tee time (e.g. 07:00)"
    )
    tee_end_time = models.TimeField(
        blank=True, null=True,
        help_text="Last tee time (e.g. 13:00)"
    )
    tee_interval_minutes = models.IntegerField(
        default=8,
        help_text="Minutes between tee time slots"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['date']

    def __str__(self):
        return f"{self.name} — {self.date}"

    @property
    def is_full(self):
        return self.current_participants >= self.max_participants

    @property
    def registration_closed(self):
        if self.registration_deadline:
            return timezone.now().date() > self.registration_deadline
        return False

    def get_available_spots(self):
        return max(0, self.max_participants - self.current_participants)

    def get_tee_time_slots(self):
        """Return list of available tee time strings based on admin-configured parameters."""
        if not self.tee_start_time or not self.tee_end_time:
            return []
        slots = []
        current = datetime.combine(self.date, self.tee_start_time)
        end = datetime.combine(self.date, self.tee_end_time)
        interval = timedelta(minutes=self.tee_interval_minutes)
        while current <= end:
            slots.append(current.strftime('%H:%M'))
            current += interval
        return slots


class TournamentRegistration(models.Model):
    GROUP_CHOICES = [
        ('individual', 'Individual'),
        ('twoball',    '2-Ball'),
        ('threeball',  '3-Ball'),
        ('fourball',   '4-Ball'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('pending',    'Pending'),
        ('processing', 'Processing'),
        ('completed',  'Completed'),
        ('failed',     'Failed'),
        ('cancelled',  'Cancelled'),
    ]

    CATEGORY_CHOICES = [
        ('individual',   'Individual Player'),
        ('team_captain', 'Team Captain'),
        ('sponsor',      'Sponsor'),
        ('spectator',    'Spectator'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    tournament = models.ForeignKey(Tournament, on_delete=models.CASCADE, related_name='registrations')

    # Primary registrant
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone_regex = RegexValidator(
        regex=r'^\+?254\d{9}$|^0\d{9}$',
        message="Enter a valid Kenyan phone number"
    )
    phone_number = models.CharField(validators=[phone_regex], max_length=15)
    company = models.CharField(max_length=200, blank=True)
    handicap = models.CharField(max_length=10, blank=True, help_text="Golf handicap (e.g. 18, 24.3)")
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='individual')

    # Tee time
    desired_tee_time = models.TimeField(
        blank=True, null=True,
        help_text="Preferred tee time selected from event slots"
    )

    # Group type
    group_type = models.CharField(
        max_length=12, choices=GROUP_CHOICES, default='individual',
        help_text="Playing format for this registration"
    )

    # Playing partners (up to 3)
    partner_1_name = models.CharField(max_length=200, blank=True)
    partner_1_handicap = models.CharField(max_length=10, blank=True)
    partner_2_name = models.CharField(max_length=200, blank=True)
    partner_2_handicap = models.CharField(max_length=10, blank=True)
    partner_3_name = models.CharField(max_length=200, blank=True)
    partner_3_handicap = models.CharField(max_length=10, blank=True)

    dietary_requirements = models.TextField(blank=True)
    additional_notes = models.TextField(blank=True)

    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='pending')
    paystack_reference = models.CharField(max_length=100, blank=True, null=True)
    amount_paid = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['desired_tee_time', 'created_at']

    def __str__(self):
        return f"{self.full_name} — {self.tournament.name} ({self.tee_time_display})"

    @property
    def is_paid(self):
        return self.payment_status == 'completed'

    @property
    def tee_time_display(self):
        if self.desired_tee_time:
            return self.desired_tee_time.strftime('%I:%M %p')
        return 'Not selected'

    @property
    def partners(self):
        """Return list of (name, handicap) for non-empty partners."""
        result = []
        for i in range(1, 4):
            name = getattr(self, f'partner_{i}_name', '').strip()
            hdcp = getattr(self, f'partner_{i}_handicap', '').strip()
            if name:
                result.append({'name': name, 'handicap': hdcp})
        return result

    @property
    def group_size(self):
        return 1 + len(self.partners)
