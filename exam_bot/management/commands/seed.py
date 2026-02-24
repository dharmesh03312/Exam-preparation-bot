from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

class Command(BaseCommand):
    help = 'Seed the database with a demo user'

    def handle(self, *args, **options):
        User = get_user_model()
        if not User.objects.filter(username='demo').exists():
            user = User.objects.create_user(
                username='demo',
                email='demo@example.com',
                password='demo1234',
                first_name='Demo',
                last_name='User'
            )
            self.stdout.write(self.style.SUCCESS('Created demo user: demo/demo1234'))
        else:
            self.stdout.write(self.style.WARNING('Demo user already exists'))



