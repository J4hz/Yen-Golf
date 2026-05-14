from django.urls import path
from .views import paystack_callback, payment_status_json

urlpatterns = [
    path('payments/paystack/callback/', paystack_callback, name='paystack-callback'),
    path('payment/status/<str:reference>/', payment_status_json, name='payment-status-json'),
]
