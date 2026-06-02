from django.urls import path
from .views import payment_pending, payment_status_json

urlpatterns = [
    path('payments/pending/', payment_pending, name='payment-pending'),
    path('payment/status/<str:reference>/', payment_status_json, name='payment-status-json'),
]
