from django.urls import path
from .views import cohort_signup, registration_success

urlpatterns = [
    path('cohort-signup/', cohort_signup, name='cohort-signup'),
    path('cohort-signup/success/<uuid:pk>/', registration_success, name='registration-success'),
]
