from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('tournaments', '0002_alter_tournament_options_and_more'),
    ]

    operations = [
        migrations.RenameField(
            model_name='tournamentregistration',
            old_name='kotani_reference',
            new_name='paystack_reference',
        ),
    ]
