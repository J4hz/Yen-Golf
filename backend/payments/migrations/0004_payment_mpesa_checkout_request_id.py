from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('payments', '0003_paystack_replace_kotani'),
    ]

    operations = [
        migrations.AddField(
            model_name='payment',
            name='mpesa_checkout_request_id',
            field=models.CharField(blank=True, max_length=200),
        ),
        migrations.AddIndex(
            model_name='payment',
            index=models.Index(fields=['mpesa_checkout_request_id'], name='payments_pa_mpesa_cr_idx'),
        ),
    ]
