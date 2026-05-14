from rest_framework import serializers
from .models import Tournament, TournamentRegistration


class TournamentSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    available_spots = serializers.SerializerMethodField()
    is_open = serializers.SerializerMethodField()
    tee_time_slots = serializers.SerializerMethodField()

    class Meta:
        model = Tournament
        fields = [
            'id', 'name', 'description', 'date', 'location',
            'entry_fee', 'max_participants', 'current_participants',
            'image_url', 'registration_deadline', 'is_open',
            'format', 'handicap_required', 'contact_person',
            'contact_phone', 'contact_email', 'available_spots',
            'tee_start_time', 'tee_end_time', 'tee_interval_minutes',
            'tee_time_slots', 'is_active', 'created_at',
        ]

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

    def get_available_spots(self, obj):
        return obj.get_available_spots()

    def get_is_open(self, obj):
        return obj.is_registration_open and not obj.registration_closed and not obj.is_full

    def get_tee_time_slots(self, obj):
        return obj.get_tee_time_slots()


class TournamentRegistrationSerializer(serializers.ModelSerializer):
    tournament_name = serializers.CharField(source='tournament.name', read_only=True)
    partners = serializers.SerializerMethodField()

    class Meta:
        model = TournamentRegistration
        fields = [
            'id', 'tournament', 'tournament_name', 'full_name', 'email',
            'phone_number', 'company', 'handicap', 'category',
            'desired_tee_time', 'group_type',
            'partner_1_name', 'partner_1_handicap',
            'partner_2_name', 'partner_2_handicap',
            'partner_3_name', 'partner_3_handicap',
            'partners', 'group_size',
            'dietary_requirements', 'additional_notes',
            'payment_status', 'paystack_reference', 'amount_paid',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'paystack_reference', 'amount_paid', 'created_at', 'updated_at']

    def get_partners(self, obj):
        return obj.partners


class TournamentRegistrationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = TournamentRegistration
        fields = [
            'tournament', 'full_name', 'email', 'phone_number',
            'company', 'handicap', 'category',
            'desired_tee_time', 'group_type',
            'partner_1_name', 'partner_1_handicap',
            'partner_2_name', 'partner_2_handicap',
            'partner_3_name', 'partner_3_handicap',
            'dietary_requirements', 'additional_notes',
        ]

    def validate(self, data):
        tournament = data['tournament']
        if not tournament.is_registration_open:
            raise serializers.ValidationError({'tournament': 'Registration for this tournament is closed'})
        if tournament.registration_closed:
            raise serializers.ValidationError({'tournament': 'Registration deadline has passed'})
        if tournament.is_full:
            raise serializers.ValidationError({'tournament': 'This tournament is fully booked'})
        return data
