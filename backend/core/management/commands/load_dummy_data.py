"""
Management command: python manage.py load_dummy_data

Populates the database with realistic YEN Golf data sourced from golf.yenafrica.net.
Safe to run multiple times — skips existing records.
"""
from datetime import date, time
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Load dummy data based on real YEN Golf information'

    def handle(self, *args, **options):
        self._load_site_settings()
        self._load_cohort_packages()
        self._load_testimonials()
        self._load_tournaments()
        self.stdout.write(self.style.SUCCESS('Dummy data loaded successfully.'))

    # ─── SiteSettings ────────────────────────────────────────────────────────

    def _load_site_settings(self):
        from core.models import SiteSettings
        obj = SiteSettings.get()

        obj.site_name = 'YEN Golf'
        obj.tagline = 'Learn Golf — Play Golf'
        obj.contact_phone = '+254 740 205 991'
        obj.contact_whatsapp = '+254 740 205 991'
        obj.contact_email = 'golf@yenafrica.net'
        obj.contact_address = 'Runda Mall, Kiambu Road, Nairobi, Kenya'

        obj.color_primary = '#EC1B24'
        obj.color_primary_dark = '#A60E14'
        obj.color_accent = '#A9191F'
        obj.color_text_dark = '#320204'
        obj.color_gold = '#C8A96E'

        obj.welcome_title = 'Learn Golf — Play Golf'
        obj.welcome_text_1 = (
            'YEN Golf is Kenya\'s premier weekend golf training program. '
            'We have taken over 107 cohorts through the fundamentals of golf '
            'and into the game they love.'
        )
        obj.welcome_text_2 = (
            'Our weekend cohorts run at Windsor Golf Hotel and Golf Park Kenya, '
            'bringing together beginners and improvers of all backgrounds.'
        )
        obj.welcome_badge = 'Cohort 108 — Enrolling Now'

        obj.stat_participants = 2000
        obj.stat_tournaments = 15
        obj.stat_cohorts = 107
        obj.stat_years = 8

        obj.cta_title = 'Ready to Start Your Golf Journey?'
        obj.cta_text = (
            'Join over 2,000 alumni who have learned to play golf through '
            'the YEN weekend cohort program.'
        )

        obj.about_title = 'About YEN Golf'
        obj.about_subtitle = 'Bringing Golf to Every Kenyan'
        obj.about_content = (
            'YEN Africa\'s golf program was founded with a singular mission: '
            'make golf accessible to every Kenyan. Through structured weekend cohorts, '
            'world-class coaching, and a warm community, we have grown from a small idea '
            'into one of East Africa\'s most recognized golf development initiatives.'
        )
        obj.about_mission = (
            'To democratize golf in Kenya by providing affordable, structured, '
            'and enjoyable training for all skill levels.'
        )
        obj.about_vision = (
            'A Kenya where golf is a sport for everyone — not just the few.'
        )

        obj.footer_description = (
            'YEN Golf — Learn Golf, Play Golf. '
            'Kenya\'s premier weekend golf training program.'
        )
        obj.footer_copyright = '© 2025 YEN Africa. All rights reserved.'

        obj.meta_description = (
            'Join YEN Golf — Kenya\'s premier weekend golf cohort. '
            'Learn from professionals at Windsor Golf Hotel and Golf Park Kenya.'
        )

        obj.save()
        self.stdout.write('  SiteSettings updated.')

    # ─── Cohort Packages ─────────────────────────────────────────────────────

    def _load_cohort_packages(self):
        from cohorts.models import CohortPackage

        packages = [
            {
                'name': 'Windsor Golf Hotel Package',
                'package_type': 'windsor',
                'location': 'Windsor Golf Hotel & Country Club, Nairobi',
                'price_kes': 35000,
                'current_cohort_number': 108,
                'start_date': date(2025, 6, 7),
                'end_date': date(2025, 7, 27),
                'days_available': 'Saturday, Sunday',
                'slots_per_day': 20,
                'description': (
                    'Our flagship weekend cohort at the prestigious Windsor Golf Hotel & Country Club. '
                    'Eight weeks of professional coaching covering grip, stance, swing mechanics, '
                    'course management, and etiquette. Includes range balls and green fees.'
                ),
            },
            {
                'name': 'Golf Park Kenya Package',
                'package_type': 'golf_park',
                'location': 'Golf Park Kenya, Nairobi',
                'price_kes': 28000,
                'current_cohort_number': 108,
                'start_date': date(2025, 6, 7),
                'end_date': date(2025, 7, 27),
                'days_available': 'Saturday, Sunday',
                'slots_per_day': 20,
                'description': (
                    'An excellent entry-level cohort at Golf Park Kenya in the heart of Nairobi. '
                    'Eight weekends of structured coaching with experienced YEN instructors. '
                    'Ideal for beginners and those looking to refine their fundamentals.'
                ),
            },
            {
                'name': 'Corporate Package',
                'package_type': 'corporate',
                'location': 'Windsor Golf Hotel & Country Club, Nairobi',
                'price_kes': 120000,
                'current_cohort_number': 108,
                'start_date': date(2025, 6, 7),
                'end_date': date(2025, 7, 27),
                'days_available': 'Saturday',
                'slots_per_day': 8,
                'description': (
                    'Tailored for companies and teams. The corporate package includes a dedicated '
                    'session at Windsor Golf Hotel for up to 8 participants, branded materials, '
                    'a post-round networking lunch, and a certificate of completion. '
                    'Perfect for team-building and client entertainment.'
                ),
            },
        ]

        for data in packages:
            pkg, created = CohortPackage.objects.get_or_create(
                package_type=data['package_type'],
                current_cohort_number=data['current_cohort_number'],
                defaults=data,
            )
            if created:
                self.stdout.write(f'  Created package: {pkg.name}')
            else:
                self.stdout.write(f'  Package already exists: {pkg.name}')

    # ─── Testimonials ─────────────────────────────────────────────────────────

    def _load_testimonials(self):
        from core.models import Testimonial

        testimonials = [
            {
                'name': 'Dalphine W.',
                'company': 'Marketing Executive, Nairobi',
                'quote': (
                    'I never thought I would play golf. After eight weekends with YEN Golf '
                    'at Windsor, I am now hooked. The instructors are patient, the community '
                    'is warm, and the progress I made was incredible. Highly recommend!'
                ),
                'cohort_number': 105,
                'is_featured': True,
            },
            {
                'name': 'Wairimu K.',
                'company': 'Entrepreneur, Nairobi',
                'quote': (
                    'YEN Golf changed my weekends completely. I joined knowing nothing about '
                    'golf and left Cohort 104 with real skills and new friends. The structure '
                    'of the program is excellent — every session builds on the last.'
                ),
                'cohort_number': 104,
                'is_featured': True,
            },
            {
                'name': 'Ismael O.',
                'company': 'Finance Professional, Nairobi',
                'quote': (
                    'The corporate package was perfect for our team. YEN Golf organized '
                    'everything seamlessly — the coaching was professional and our team '
                    'thoroughly enjoyed the experience. We will definitely be back.'
                ),
                'cohort_number': 106,
                'is_featured': True,
            },
            {
                'name': 'Barry M.',
                'company': 'Engineer, Nairobi',
                'quote': (
                    'As someone who had tried other golf lessons before, YEN Golf stands out. '
                    'The cohort format means you learn together, which makes it so much more fun. '
                    'My handicap dropped significantly after completing the program.'
                ),
                'cohort_number': 103,
                'is_featured': False,
            },
            {
                'name': 'Mary N.',
                'company': 'Doctor, Nairobi',
                'quote': (
                    'I was hesitant about golf being "for me" but YEN Golf proved me wrong. '
                    'The welcoming environment and step-by-step teaching style made all the '
                    'difference. Now I play every weekend!'
                ),
                'cohort_number': 107,
                'is_featured': False,
            },
            {
                'name': 'Peter O.',
                'company': 'Business Owner, Nairobi',
                'quote': (
                    'Golf Park Kenya cohort was fantastic value. The facilities are great, '
                    'the coaches are knowledgeable, and the price point makes it accessible. '
                    'YEN Golf is doing amazing work for golf in Kenya.'
                ),
                'cohort_number': 102,
                'is_featured': False,
            },
        ]

        for data in testimonials:
            obj, created = Testimonial.objects.get_or_create(
                name=data['name'],
                defaults=data,
            )
            if created:
                self.stdout.write(f'  Created testimonial: {obj.name}')

    # ─── Tournaments ─────────────────────────────────────────────────────────

    def _load_tournaments(self):
        from tournaments.models import Tournament

        events = [
            {
                'name': 'YEN Golf Charity Classic 2026',
                'description': (
                    'Our annual charity golf tournament raising funds for youth golf development '
                    'in Kenya. Open to all skill levels. Stableford format with prizes across '
                    'multiple categories. Includes post-round gala dinner at Windsor Golf Hotel.'
                ),
                'date': date(2026, 6, 20),
                'location': 'Windsor Golf Hotel & Country Club, Nairobi',
                'entry_fee': 15000,
                'max_participants': 80,
                'format': 'Stableford',
                'handicap_required': False,
                'registration_deadline': date(2026, 6, 13),
                'is_registration_open': True,
                'contact_person': 'YEN Golf Team',
                'contact_phone': '+254 740 205 991',
                'contact_email': 'golf@yenafrica.net',
                'tee_start_time': time(7, 0),
                'tee_end_time': time(11, 0),
                'tee_interval_minutes': 8,
            },
            {
                'name': 'Corporate Golf Day — Q3 2026',
                'description': (
                    'A scramble format corporate golf day for teams of four. Perfect for '
                    'client entertainment and team building. Includes breakfast, range warm-up, '
                    'and networking lunch. Sponsored by WIN Group.'
                ),
                'date': date(2026, 9, 26),
                'location': 'Golf Park Kenya, Nairobi',
                'entry_fee': 20000,
                'max_participants': 48,
                'format': 'Scramble (4-Ball)',
                'handicap_required': False,
                'registration_deadline': date(2026, 9, 19),
                'is_registration_open': True,
                'contact_person': 'YEN Golf Team',
                'contact_phone': '+254 740 205 991',
                'contact_email': 'golf@yenafrica.net',
                'tee_start_time': time(7, 30),
                'tee_end_time': time(9, 30),
                'tee_interval_minutes': 10,
            },
        ]

        for data in events:
            obj, created = Tournament.objects.update_or_create(
                name=data['name'],
                defaults=data,
            )
            action = 'Created' if created else 'Updated'
            self.stdout.write(f'  {action} tournament: {obj.name}')
