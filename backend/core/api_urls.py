from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    TestimonialViewSet, PartnerViewSet, NewsletterViewSet,
    MediaArticleViewSet, PastCohortViewSet, SiteSettingsViewSet,
)

router = DefaultRouter()
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'partners', PartnerViewSet, basename='partner')
router.register(r'newsletters', NewsletterViewSet, basename='newsletter')
router.register(r'media', MediaArticleViewSet, basename='media')
router.register(r'past-cohorts', PastCohortViewSet, basename='past-cohort')
router.register(r'settings', SiteSettingsViewSet, basename='settings')

urlpatterns = [
    path('', include(router.urls)),
]
