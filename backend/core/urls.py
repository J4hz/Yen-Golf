from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('cohorts/', views.cohorts, name='cohorts'),
    path('cohorts/<int:cohort_number>/', views.cohort_detail, name='cohort-detail'),
    path('events/', views.events, name='events'),
    path('tours/', views.tours, name='tours'),
    path('testimonials/', views.testimonials_page, name='testimonials'),
    path('newsletters/', views.newsletters_page, name='newsletters'),
    path('partnerships/', views.partnerships, name='partnerships'),
    path('faq/', views.faq, name='faq'),
    path('contact/', views.contact, name='contact'),
    path('packages/golf-park/', views.package_golf_park, name='package-golf-park'),
    path('packages/handicap/', views.package_handicap, name='package-handicap'),
    path('packages/corporate/', views.package_corporate, name='package-corporate'),
    path('packages/partner-promo/', views.package_partner_promo, name='package-partner-promo'),
    path('legal/terms/', views.legal_terms, name='legal-terms'),
    path('legal/privacy/', views.legal_privacy, name='legal-privacy'),
    path('legal/disclaimer/', views.legal_disclaimer, name='legal-disclaimer'),
    path('api/fcm/register/', views.register_fcm_token, name='fcm-register'),
    path('firebase-messaging-sw.js', views.firebase_service_worker, name='firebase-sw'),
]
