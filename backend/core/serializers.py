from rest_framework import serializers
from .models import Testimonial, Partner, Newsletter, MediaArticle, PastCohort, SiteSettings


class TestimonialSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Testimonial
        fields = [
            'id', 'name', 'quote', 'photo_url', 'company', 
            'cohort_number', 'is_featured', 'created_at'
        ]
    
    def get_photo_url(self, obj):
        if obj.photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.photo.url)
            return obj.photo.url
        return None


class PartnerSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Partner
        fields = [
            'id', 'name', 'logo_url', 'website', 'description',
            'is_active', 'order', 'created_at'
        ]
    
    def get_logo_url(self, obj):
        if obj.logo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.logo.url)
            return obj.logo.url
        return None


class NewsletterSerializer(serializers.ModelSerializer):
    cover_image_url = serializers.SerializerMethodField()
    pdf_url = serializers.SerializerMethodField()
    absolute_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Newsletter
        fields = [
            'id', 'title', 'cover_image_url', 'pdf_url', 'external_url',
            'absolute_url', 'issue_number', 'published_date', 'is_active', 'created_at'
        ]
    
    def get_cover_image_url(self, obj):
        if obj.cover_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.cover_image.url)
            return obj.cover_image.url
        return None
    
    def get_pdf_url(self, obj):
        if obj.pdf_file:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.pdf_file.url)
            return obj.pdf_file.url
        return None
    
    def get_absolute_url(self, obj):
        return obj.get_absolute_url()


class MediaArticleSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = MediaArticle
        fields = [
            'id', 'title', 'publication', 'publication_date', 'image_url',
            'external_url', 'excerpt', 'is_featured', 'created_at'
        ]
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class PastCohortSerializer(serializers.ModelSerializer):
    thumbnail_url = serializers.SerializerMethodField()
    
    class Meta:
        model = PastCohort
        fields = [
            'id', 'cohort_number', 'location', 'start_date', 'end_date',
            'thumbnail_url', 'description', 'number_of_participants',
            'is_active', 'created_at'
        ]
    
    def get_thumbnail_url(self, obj):
        if obj.thumbnail:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.thumbnail.url)
            return obj.thumbnail.url
        return None


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            'site_name', 'contact_email', 'contact_phone', 'contact_address',
            'facebook_url', 'twitter_url', 'instagram_url', 'linkedin_url',
            'current_cohort_number', 'next_cohort_date',
            'meta_description', 'meta_keywords'
        ]
