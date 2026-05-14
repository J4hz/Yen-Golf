from rest_framework import serializers
from .models import CohortPackage, CohortRegistration


class CohortPackageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    available_slots = serializers.SerializerMethodField()
    
    class Meta:
        model = CohortPackage
        fields = [
            'id', 'name', 'package_type', 'location', 'price_kes',
            'current_cohort_number', 'start_date', 'end_date',
            'days_available', 'slots_per_day', 'description',
            'image_url', 'available_slots', 'is_active', 'created_at'
        ]
    
    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
    
    def get_available_slots(self, obj):
        """Get available slots for each day"""
        days = [day.strip() for day in obj.days_available.split(',')]
        return {
            day: obj.get_available_slots(day)
            for day in days
        }


class CohortRegistrationSerializer(serializers.ModelSerializer):
    package_details = CohortPackageSerializer(source='package', read_only=True)
    
    class Meta:
        model = CohortRegistration
        fields = [
            'id', 'package', 'package_details', 'full_name', 'email',
            'phone_number', 'company', 'profession', 'referral_source',
            'preferred_day',
            'payment_status', 'paystack_reference',
            'amount_paid', 'additional_notes', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'paystack_reference', 'amount_paid', 'created_at', 'updated_at']


class CohortRegistrationCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating cohort registrations"""
    
    class Meta:
        model = CohortRegistration
        fields = [
            'package', 'full_name', 'email', 'phone_number',
            'company', 'profession', 'referral_source',
            'preferred_day', 'additional_notes'
        ]
    
    def validate_phone_number(self, value):
        """Validate phone number format"""
        if not value.startswith('+254') or len(value) != 13:
            raise serializers.ValidationError(
                "Phone number must be in format: +254XXXXXXXXX"
            )
        return value
    
    def validate(self, data):
        """Validate that the preferred day is available"""
        package = data['package']
        preferred_day = data['preferred_day']
        
        # Check if preferred day is in available days
        available_days = [day.strip() for day in package.days_available.split(',')]
        if preferred_day not in available_days:
            raise serializers.ValidationError({
                'preferred_day': f"Day '{preferred_day}' is not available. Available days: {', '.join(available_days)}"
            })
        
        # Check if day is full
        if package.is_day_full(preferred_day):
            raise serializers.ValidationError({
                'preferred_day': f"Day '{preferred_day}' is fully booked. No available slots."
            })
        
        return data
