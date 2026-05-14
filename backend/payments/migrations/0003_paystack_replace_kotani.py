from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('payments', '0002_payment_order_alter_payment_payment_type'),
    ]

    operations = [
        # 1. Drop the old index that references kotani_reference before renaming
        migrations.RemoveIndex(
            model_name='payment',
            name='payments_pa_kotani__7f5a7b_idx',
        ),
        # 2. Rename the field
        migrations.RenameField(
            model_name='payment',
            old_name='kotani_reference',
            new_name='paystack_reference',
        ),
        # 3. Add the new index on paystack_reference
        migrations.AddIndex(
            model_name='payment',
            index=models.Index(fields=['paystack_reference'], name='payments_pa_paystack_idx'),
        ),
        # 4. Remove Kotani-specific fields that no longer apply
        migrations.RemoveField(
            model_name='payment',
            name='kotani_checkout_request_id',
        ),
        migrations.RemoveField(
            model_name='payment',
            name='kotani_merchant_request_id',
        ),
        # 5. Allow phone_number to be blank (no longer required for Paystack)
        migrations.AlterField(
            model_name='payment',
            name='phone_number',
            field=models.CharField(max_length=20, blank=True),
        ),
    ]
