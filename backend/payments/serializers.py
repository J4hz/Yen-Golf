from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    registration_details = serializers.SerializerMethodField()
    
    class Meta:
        model = Payment
        fields = [
            'id', 'payment_type', 'cohort_registration', 'tournament_registration',
            'registration_details', 'amount_kes', 'phone_number', 'paystack_reference',
            'status', 'raw_response', 'created_at', 'updated_at', 'completed_at'
        ]
    
    def get_registration_details(self, obj):
        """Get details of the related registration"""
        registration = obj.registration_object
        if registration:
            if obj.payment_type == 'cohort':
                return {
                    'id': str(registration.id),
                    'full_name': registration.full_name,
                    'email': registration.email,
                    'package_name': registration.package.name,
                    'preferred_day': registration.preferred_day
                }
            elif obj.payment_type == 'tournament':
                return {
                    'id': str(registration.id),
                    'full_name': registration.full_name,
                    'email': registration.email,
                    'tournament_name': registration.tournament.name,
                    'category': registration.category
                }
        return None
