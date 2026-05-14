from django.contrib import admin
from unfold.admin import ModelAdmin
from .models import (
    HeroSlide, QuickLink, FAQ, GolfTour, FCMToken, EmailTemplate,
    Testimonial, Partner, Newsletter, MediaArticle,
    PastCohort, ContactMessage, SiteSettings,
)


@admin.register(HeroSlide)
class HeroSlideAdmin(ModelAdmin):
    list_display = ['title', 'subtitle', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    ordering = ['order']
    fieldsets = (
        ('Content', {'fields': ('subtitle', 'title', 'description')}),
        ('Call to Action', {'fields': ('cta_text', 'cta_url')}),
        ('Image', {'fields': ('image',)}),
        ('Settings', {'fields': ('order', 'is_active')}),
    )


@admin.register(QuickLink)
class QuickLinkAdmin(ModelAdmin):
    list_display = ['title', 'url', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    ordering = ['order']
    fieldsets = (
        ('Content', {'fields': ('title', 'description', 'button_text')}),
        ('Image', {'fields': ('image',)}),
        ('Link', {'fields': ('url',)}),
        ('Settings', {'fields': ('order', 'is_active')}),
    )


@admin.register(Testimonial)
class TestimonialAdmin(ModelAdmin):
    list_display = ['name', 'company', 'cohort_number', 'is_featured', 'created_at']
    list_filter = ['is_featured', 'created_at']
    search_fields = ['name', 'company', 'quote']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('name', 'quote', 'company', 'cohort_number')}),
        ('Media', {'fields': ('photo',)}),
        ('Settings', {'fields': ('is_featured',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(Partner)
class PartnerAdmin(ModelAdmin):
    list_display = ['name', 'order', 'is_active', 'created_at']
    list_editable = ['order', 'is_active']
    search_fields = ['name', 'description']
    ordering = ['order', 'name']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('name', 'website', 'description')}),
        ('Media', {'fields': ('logo',)}),
        ('Settings', {'fields': ('order', 'is_active')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(Newsletter)
class NewsletterAdmin(ModelAdmin):
    list_display = ['title', 'issue_number', 'published_date', 'is_active']
    list_filter = ['is_active', 'published_date']
    search_fields = ['title']
    ordering = ['-published_date']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('title', 'description', 'issue_number', 'published_date')}),
        ('Media', {'fields': ('cover_image', 'pdf_file', 'external_url')}),
        ('Settings', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(MediaArticle)
class MediaArticleAdmin(ModelAdmin):
    list_display = ['title', 'publication', 'publication_date', 'is_featured']
    list_filter = ['is_featured', 'publication']
    search_fields = ['title', 'publication', 'excerpt']
    ordering = ['-publication_date']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('title', 'publication', 'publication_date', 'excerpt')}),
        ('Media', {'fields': ('image',)}),
        ('External Link', {'fields': ('external_url',)}),
        ('Settings', {'fields': ('is_featured',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(PastCohort)
class PastCohortAdmin(ModelAdmin):
    list_display = ['cohort_number', 'location', 'start_date', 'number_of_participants', 'is_active']
    list_filter = ['location', 'is_active']
    search_fields = ['location', 'description']
    ordering = ['-cohort_number']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('cohort_number', 'location', 'description')}),
        ('Dates', {'fields': ('start_date', 'end_date')}),
        ('Details', {'fields': ('number_of_participants',)}),
        ('Media', {'fields': ('thumbnail',)}),
        ('Settings', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(ContactMessage)
class ContactMessageAdmin(ModelAdmin):
    list_display = ['name', 'email', 'subject', 'is_read', 'created_at']
    list_filter = ['is_read', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    ordering = ['-created_at']
    readonly_fields = ['name', 'email', 'phone', 'subject', 'message', 'created_at']
    list_editable = ['is_read']

    def has_add_permission(self, request):
        return False


@admin.register(SiteSettings)
class SiteSettingsAdmin(ModelAdmin):
    list_display = ['site_name', 'contact_email', 'current_cohort_number']
    readonly_fields = ['id']

    fieldsets = (
        ('Branding', {
            'fields': ('site_name', 'tagline', 'logo', 'favicon'),
        }),
        ('Colors', {
            'description': 'Change brand colors — affects the entire site instantly.',
            'fields': ('color_primary', 'color_primary_dark', 'color_accent', 'color_text_dark', 'color_gold'),
        }),
        ('Contact Information', {
            'fields': ('contact_email', 'contact_phone', 'contact_whatsapp', 'contact_address'),
        }),
        ('Admin Notifications', {
            'description': 'Email address that receives alerts when signups and orders arrive.',
            'fields': ('admin_notification_email',),
        }),
        ('Social Media', {
            'fields': ('facebook_url', 'twitter_url', 'instagram_url', 'linkedin_url', 'youtube_url'),
        }),
        ('Cohort Information', {
            'fields': ('current_cohort_number', 'next_cohort_date'),
        }),
        ('Home Page — Welcome Section', {
            'fields': ('welcome_title', 'welcome_text_1', 'welcome_text_2', 'welcome_text_3', 'welcome_image', 'welcome_badge'),
        }),
        ('Home Page — Stats', {
            'fields': ('stat_participants', 'stat_tournaments', 'stat_cohorts', 'stat_years'),
        }),
        ('Home Page — CTA Banner', {
            'fields': ('cta_title', 'cta_text'),
        }),
        ('About Page', {
            'fields': ('about_title', 'about_subtitle', 'about_content', 'about_image', 'about_mission', 'about_vision'),
        }),
        ('Footer', {
            'fields': ('footer_description', 'footer_copyright'),
        }),
        ('SEO', {
            'fields': ('meta_description', 'meta_keywords'),
            'classes': ('collapse',),
        }),
        ('Push Notifications — Firebase Web Config', {
            'description': 'Enter your Firebase project web config to enable browser push notifications.',
            'fields': ('firebase_api_key', 'firebase_project_id', 'firebase_messaging_sender_id', 'firebase_app_id', 'firebase_vapid_key'),
            'classes': ('collapse',),
        }),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(FAQ)
class FAQAdmin(ModelAdmin):
    list_display = ['question', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    ordering = ['order']
    fieldsets = (
        ('Content', {'fields': ('question', 'answer')}),
        ('Settings', {'fields': ('order', 'is_active')}),
    )


@admin.register(GolfTour)
class GolfTourAdmin(ModelAdmin):
    list_display = ['title', 'location', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    ordering = ['order']
    fieldsets = (
        ('Content', {'fields': ('title', 'description', 'location')}),
        ('Image', {'fields': ('image',)}),
        ('Call to Action', {'fields': ('url', 'button_text')}),
        ('Settings', {'fields': ('order', 'is_active')}),
    )


@admin.register(FCMToken)
class FCMTokenAdmin(ModelAdmin):
    list_display = ['label', 'is_active', 'created_at']
    list_editable = ['is_active']
    list_filter = ['is_active']
    readonly_fields = ['token', 'created_at']
    fieldsets = (
        ('Token', {'fields': ('token', 'label')}),
        ('Settings', {'fields': ('is_active',)}),
        ('Timestamps', {'fields': ('created_at',), 'classes': ('collapse',)}),
    )

    def has_add_permission(self, request):
        return False


@admin.register(EmailTemplate)
class EmailTemplateAdmin(ModelAdmin):
    list_display = ['template_type', 'subject', 'is_active', 'updated_at']
    list_editable = ['is_active']
    fieldsets = (
        ('Template Type', {'fields': ('template_type', 'is_active')}),
        ('Email Content', {
            'description': (
                'Available variables — '
                'Cohort: {customer_name} {reference} {amount} {date} {cohort_number} {package_name} {preferred_day} {phone}. '
                'Tournament: {customer_name} {reference} {amount} {date} {tournament_name} {tee_time} {group_type} {phone}. '
                'Order: {customer_name} {reference} {amount} {date} {order_id} {delivery_type} {phone}.'
            ),
            'fields': ('subject', 'greeting', 'intro_text', 'closing_text'),
        }),
        ('Canva Receipt Template', {
            'description': 'Paste the link to your Canva receipt design here for reference.',
            'fields': ('canva_receipt_url',),
        }),
    )
