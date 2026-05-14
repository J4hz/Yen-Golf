from rest_framework import viewsets
from rest_framework.response import Response
from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django import forms
import json

from .models import (
    Testimonial, Partner, Newsletter, MediaArticle,
    PastCohort, SiteSettings, ContactMessage, HeroSlide,
)
from .serializers import (
    TestimonialSerializer, PartnerSerializer, NewsletterSerializer,
    MediaArticleSerializer, PastCohortSerializer, SiteSettingsSerializer,
)
from cohorts.models import CohortPackage, CohortRegistration


# ─── REST API ViewSets ──────────────────────────────────────────────────────

class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = TestimonialSerializer
    queryset = Testimonial.objects.all()

    def get_queryset(self):
        qs = Testimonial.objects.all()
        featured = self.request.query_params.get('featured')
        if featured is not None:
            qs = qs.filter(is_featured=featured.lower() == 'true')
        return qs


class PartnerViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Partner.objects.filter(is_active=True)
    serializer_class = PartnerSerializer


class NewsletterViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Newsletter.objects.filter(is_active=True)
    serializer_class = NewsletterSerializer


class MediaArticleViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = MediaArticleSerializer
    queryset = MediaArticle.objects.all()

    def get_queryset(self):
        qs = MediaArticle.objects.all()
        featured = self.request.query_params.get('featured')
        if featured is not None:
            qs = qs.filter(is_featured=featured.lower() == 'true')
        return qs


class PastCohortViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PastCohort.objects.filter(is_active=True)
    serializer_class = PastCohortSerializer


class SiteSettingsViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = SiteSettingsSerializer
    queryset = SiteSettings.objects.all()

    def get_queryset(self):
        return SiteSettings.objects.all()

    def list(self, request):
        obj = SiteSettings.get()
        return Response(self.get_serializer(obj).data)


# ─── Contact Form ────────────────────────────────────────────────────────────

class ContactForm(forms.ModelForm):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'subject', 'message']
        widgets = {
            'name':    forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Your full name'}),
            'email':   forms.EmailInput(attrs={'class': 'form-input', 'placeholder': 'your@email.com'}),
            'phone':   forms.TextInput(attrs={'class': 'form-input', 'placeholder': '+254 XXX XXX XXX'}),
            'subject': forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'How can we help?'}),
            'message': forms.Textarea(attrs={'class': 'form-textarea', 'rows': 5, 'placeholder': 'Your message...'}),
        }


# ─── Page Views ──────────────────────────────────────────────────────────────

def home(request):
    from .models import QuickLink
    slides = HeroSlide.objects.filter(is_active=True)
    quick_links = QuickLink.objects.filter(is_active=True)
    past_cohorts = PastCohort.objects.filter(is_active=True)[:3]
    testimonials = Testimonial.objects.filter(is_featured=True)[:6]
    if not testimonials.exists():
        testimonials = Testimonial.objects.all()[:6]
    partners = Partner.objects.filter(is_active=True)
    return render(request, 'index.html', {
        'slides': slides,
        'quick_links': quick_links,
        'past_cohorts': past_cohorts,
        'testimonials': testimonials,
        'partners': partners,
    })


def about(request):
    return render(request, 'about.html', {})


def cohorts(request):
    past_cohorts = PastCohort.objects.filter(is_active=True)
    return render(request, 'cohorts.html', {'past_cohorts': past_cohorts})


def cohort_detail(request, cohort_number):
    try:
        cohort = PastCohort.objects.get(cohort_number=cohort_number, is_active=True)
    except PastCohort.DoesNotExist:
        cohort = None
    return render(request, 'cohort-detail.html', {'cohort': cohort})


def events(request):
    from tournaments.models import Tournament
    tournaments = Tournament.objects.filter(is_active=True) if hasattr(Tournament, 'is_active') else Tournament.objects.all()
    return render(request, 'events.html', {'tournaments': tournaments})


def tours(request):
    from .models import GolfTour
    tours_qs = GolfTour.objects.filter(is_active=True)
    return render(request, 'tours.html', {'tours': tours_qs})


def testimonials_page(request):
    testimonials = Testimonial.objects.all()
    return render(request, 'testimonials.html', {'testimonials': testimonials})


def newsletters_page(request):
    newsletters = Newsletter.objects.filter(is_active=True)
    return render(request, 'newsletters.html', {'newsletters': newsletters})


def partnerships(request):
    partners = Partner.objects.filter(is_active=True)
    return render(request, 'partnerships.html', {'partners': partners})


def faq(request):
    from .models import FAQ
    faqs = FAQ.objects.filter(is_active=True)
    return render(request, 'faq.html', {'faqs': faqs})


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Thank you! Your message has been received. We will be in touch shortly.')
            return redirect('contact')
    else:
        form = ContactForm()
    return render(request, 'contact.html', {'form': form})


def package_golf_park(request):
    try:
        package = CohortPackage.objects.get(package_type='golf_park', is_active=True)
    except CohortPackage.DoesNotExist:
        package = None
    return render(request, 'packages/golf-park.html', {'package': package})


def package_handicap(request):
    return render(request, 'packages/handicap.html', {})


def package_corporate(request):
    try:
        package = CohortPackage.objects.get(package_type='corporate', is_active=True)
    except CohortPackage.DoesNotExist:
        package = None
    return render(request, 'packages/corporate.html', {'package': package})


def package_partner_promo(request):
    return render(request, 'packages/partner-promo.html', {})


def legal_terms(request):
    return render(request, 'legal/terms.html', {})


def legal_privacy(request):
    return render(request, 'legal/privacy.html', {})


def legal_disclaimer(request):
    return render(request, 'legal/disclaimer.html', {})


def firebase_service_worker(request):
    from .models import SiteSettings
    from django.template.loader import render_to_string
    from django.http import HttpResponse
    site = SiteSettings.get()
    content = render_to_string('firebase-messaging-sw.js', {
        'firebase_api_key': site.firebase_api_key,
        'firebase_project_id': site.firebase_project_id,
        'firebase_messaging_sender_id': site.firebase_messaging_sender_id,
        'firebase_app_id': site.firebase_app_id,
    })
    return HttpResponse(content, content_type='application/javascript')


@csrf_exempt
@require_POST
def register_fcm_token(request):
    from .models import FCMToken
    try:
        data = json.loads(request.body)
        token = (data.get('token') or '').strip()
        if not token:
            return JsonResponse({'error': 'token required'}, status=400)
        FCMToken.objects.get_or_create(token=token)
        return JsonResponse({'status': 'ok'})
    except Exception:
        return JsonResponse({'error': 'invalid request'}, status=400)
