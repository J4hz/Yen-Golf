from django.db import models
from django.urls import reverse


class HeroSlide(models.Model):
    subtitle = models.CharField(max_length=200, help_text="Small text above the title (e.g. 'Professional Training at Windsor')")
    title = models.CharField(max_length=200)
    description = models.CharField(max_length=300, blank=True)
    image = models.ImageField(upload_to='hero/')
    cta_text = models.CharField(max_length=100, default="Learn More")
    cta_url = models.CharField(max_length=200, default="/cohort-signup/")
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = "Hero Slide"
        verbose_name_plural = "Hero Slides"

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    name = models.CharField(max_length=200)
    quote = models.TextField()
    photo = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    company = models.CharField(max_length=200, blank=True)
    cohort_number = models.IntegerField(blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-created_at']

    def __str__(self):
        return f"{self.name} - {self.quote[:50]}..."


class Partner(models.Model):
    name = models.CharField(max_length=200)
    logo = models.ImageField(upload_to='partners/', blank=True, null=True)
    website = models.URLField(blank=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class Newsletter(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='newsletters/', blank=True, null=True)
    pdf_file = models.FileField(upload_to='newsletters/pdfs/', blank=True, null=True)
    external_url = models.URLField(blank=True, help_text="Link to external newsletter")
    issue_number = models.IntegerField(blank=True, null=True)
    published_date = models.DateField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_date']

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        if self.pdf_file:
            return self.pdf_file.url
        elif self.external_url:
            return self.external_url
        return '#'


class MediaArticle(models.Model):
    title = models.CharField(max_length=200)
    publication = models.CharField(max_length=200)
    publication_date = models.DateField()
    image = models.ImageField(upload_to='media/', blank=True, null=True)
    external_url = models.URLField(blank=True)
    excerpt = models.TextField(blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-publication_date']

    def __str__(self):
        return f"{self.title} - {self.publication}"


class PastCohort(models.Model):
    cohort_number = models.IntegerField()
    location = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField()
    thumbnail = models.ImageField(upload_to='cohorts/thumbnails/', blank=True, null=True)
    description = models.TextField(blank=True)
    number_of_participants = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-cohort_number']
        unique_together = ['cohort_number', 'location']

    def __str__(self):
        return f"Cohort {self.cohort_number} - {self.location}"


class FAQ(models.Model):
    question = models.CharField(max_length=300)
    answer = models.TextField()
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question


class GolfTour(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='tours/', blank=True, null=True)
    location = models.CharField(max_length=200)
    url = models.CharField(max_length=200, default='/cohort-signup/', help_text="URL for the Book Now button")
    button_text = models.CharField(max_length=60, default='Book Now')
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = "Golf Tour"
        verbose_name_plural = "Golf Tours"

    def __str__(self):
        return self.title


class FCMToken(models.Model):
    token = models.TextField(unique=True)
    label = models.CharField(max_length=100, blank=True, help_text="e.g. 'Admin iPhone', 'Office Chrome'")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "FCM Device Token"
        verbose_name_plural = "FCM Device Tokens"

    def __str__(self):
        return f"{self.label or 'Device'} ({self.token[:20]}…)"


class QuickLink(models.Model):
    title = models.CharField(max_length=100)
    description = models.CharField(max_length=200)
    image = models.ImageField(upload_to='quicklinks/', blank=True, null=True)
    url = models.CharField(max_length=200, help_text="URL path, e.g. /cohort-signup/")
    button_text = models.CharField(max_length=60, default="Learn More")
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = "Quick Link"
        verbose_name_plural = "Quick Links"

    def __str__(self):
        return self.title


class ContactMessage(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=300)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} — {self.subject}"


class SiteSettings(models.Model):
    # Branding
    site_name = models.CharField(max_length=200, default="YEN Golf")
    tagline = models.CharField(max_length=200, default="Learn Golf - Play Golf")
    logo = models.ImageField(upload_to='branding/', blank=True, null=True, help_text="Upload site logo")
    favicon = models.ImageField(upload_to='branding/', blank=True, null=True)

    # Colors (hex values, editable from admin)
    color_primary = models.CharField(max_length=7, default="#EC1B24", help_text="Primary brand color (hex e.g. #EC1B24)")
    color_primary_dark = models.CharField(max_length=7, default="#A60E14", help_text="Darker shade of primary (hex)")
    color_accent = models.CharField(max_length=7, default="#A9191F", help_text="Accent/title color (hex)")
    color_text_dark = models.CharField(max_length=7, default="#320204", help_text="Dark text color (hex)")
    color_gold = models.CharField(max_length=7, default="#C8A96E", help_text="Gold highlight color (hex)")

    # Contact info
    contact_email = models.EmailField(default="golf@yenafrica.net")
    contact_phone = models.CharField(max_length=30, default="+254 722 123 456")
    contact_whatsapp = models.CharField(max_length=30, blank=True)
    contact_address = models.TextField(blank=True, default="Runda Mall, Kiambu Road, Nairobi, Kenya")

    # Social media
    facebook_url = models.URLField(blank=True)
    twitter_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)

    # Cohort info
    current_cohort_number = models.IntegerField(default=106)
    next_cohort_date = models.DateField(blank=True, null=True)

    # Home page — welcome section
    welcome_title = models.CharField(max_length=200, default="Welcome to YEN Golf")
    welcome_text_1 = models.TextField(
        default="YEN Golf is Kenya's premier golf training academy, dedicated to transforming "
                "beginners into confident golfers and helping experienced players reach their full potential."
    )
    welcome_text_2 = models.TextField(
        blank=True,
        default="With world-class facilities at Windsor Golf Hotel and Golf Park Kenya, our expert "
                "instructors provide personalized training programs that cater to all skill levels."
    )
    welcome_text_3 = models.TextField(blank=True, default="Join our community of golf enthusiasts and discover why YEN Golf is the trusted choice for golf training in Kenya.")
    welcome_image = models.ImageField(upload_to='home/', blank=True, null=True)
    welcome_badge = models.CharField(max_length=100, default="10+ Years of Excellence")

    # Stats
    stat_participants = models.IntegerField(default=2000, help_text="Total participants trained")
    stat_tournaments = models.IntegerField(default=50, help_text="Tournaments organized")
    stat_cohorts = models.IntegerField(default=106, help_text="Cohorts completed")
    stat_years = models.IntegerField(default=10, help_text="Years of excellence")

    # CTA banner
    cta_title = models.CharField(max_length=200, default="Cohort 106 Now Open!")
    cta_text = models.TextField(default="Join our weekend training program and transform your golf game")

    # About page
    about_title = models.CharField(max_length=200, default="About YEN Golf")
    about_subtitle = models.CharField(max_length=300, blank=True, default="Kenya's Premier Golf Training Academy")
    about_content = models.TextField(
        blank=True,
        default="YEN Golf was founded with a single mission: to make golf accessible to every Kenyan. "
                "Through our structured cohort programs, weekend training, and tournament events, we have "
                "built a thriving golf community across the country."
    )
    about_image = models.ImageField(upload_to='about/', blank=True, null=True)
    about_mission = models.TextField(blank=True, default="To democratize golf in Kenya by providing world-class training at accessible prices.")
    about_vision = models.TextField(blank=True, default="A Kenya where golf is a sport for every professional, regardless of background.")

    # Footer
    footer_description = models.TextField(
        default="Kenya's premier golf training academy. Transforming beginners into confident golfers since 2014."
    )
    footer_copyright = models.CharField(max_length=200, default="© 2025 YEN Golf. All rights reserved.")

    # SEO
    meta_description = models.TextField(blank=True, default="YEN Golf provides professional golf training, cohort programs, and tournaments in Kenya.")
    meta_keywords = models.CharField(max_length=500, blank=True, default="golf training Kenya, YEN Golf, golf academy Nairobi, Windsor Golf Hotel, Golf Park Kenya")

    # Admin notification email
    admin_notification_email = models.EmailField(
        blank=True,
        help_text="Email address to receive admin notifications (new signups, orders). Leave blank to disable."
    )

    # Firebase Web Push (client-side config)
    firebase_api_key = models.CharField(max_length=200, blank=True, help_text="Firebase Web API Key")
    firebase_project_id = models.CharField(max_length=200, blank=True, help_text="Firebase Project ID")
    firebase_messaging_sender_id = models.CharField(max_length=100, blank=True, help_text="Firebase Messaging Sender ID")
    firebase_app_id = models.CharField(max_length=200, blank=True, help_text="Firebase App ID")
    firebase_vapid_key = models.TextField(blank=True, help_text="Firebase VAPID Key (for web push)")

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return self.site_name

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def get(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class EmailTemplate(models.Model):
    TYPE_CHOICES = [
        ('cohort_receipt',     'Cohort Registration Receipt'),
        ('tournament_receipt', 'Tournament Registration Receipt'),
        ('order_receipt',      'Shop Order Receipt'),
    ]

    template_type = models.CharField(max_length=30, choices=TYPE_CHOICES, unique=True)
    subject = models.CharField(
        max_length=300,
        default="Your YEN Golf Receipt — {reference}",
        help_text="Variables: {customer_name} {reference} {amount} {date}"
    )
    greeting = models.CharField(
        max_length=300,
        default="Dear {customer_name},",
        help_text="Opening line of the email"
    )
    intro_text = models.TextField(
        default="Thank you for your payment. Please find your receipt below.",
        help_text="Paragraph shown above the receipt table."
    )
    closing_text = models.TextField(
        default="If you have any questions please contact us.",
        help_text="Paragraph shown below the receipt table."
    )
    canva_receipt_url = models.URLField(
        blank=True,
        help_text="Optional: Link to your Canva receipt template for reference."
    )
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Email Template"
        verbose_name_plural = "Email Templates"

    def __str__(self):
        return self.get_template_type_display()

    def render_subject(self, ctx: dict) -> str:
        try:
            return self.subject.format(**ctx)
        except KeyError:
            return self.subject

    def render_field(self, field: str, ctx: dict) -> str:
        try:
            return getattr(self, field).format(**ctx)
        except KeyError:
            return getattr(self, field)
