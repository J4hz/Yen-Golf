"""
python manage.py create_dev_superuser

Creates a default superuser (admin / admin1234) for local development.
Safe to run multiple times — skips if the user already exists.
"""
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Create default dev superuser (username: admin, password: admin1234)'

    def handle(self, *args, **options):
        User = get_user_model()
        if User.objects.filter(username='admin').exists():
            self.stdout.write('Superuser "admin" already exists — skipping.')
            return
        User.objects.create_superuser(
            username='admin',
            email='admin@yengolf.local',
            password='admin1234',
        )
        self.stdout.write(self.style.SUCCESS(
            'Superuser created: username=admin  password=admin1234\n'
            'Go to /admin/ and log in.'
        ))
