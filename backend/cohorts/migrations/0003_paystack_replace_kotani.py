from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('cohorts', '0002_remove_cohortregistration_nine_preference_and_more'),
    ]

    operations = [
        migrations.RenameField(
            model_name='cohortregistration',
            old_name='kotani_reference',
            new_name='paystack_reference',
        ),
    ]
