from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0005_emailtemplate'),
    ]

    operations = [
        migrations.DeleteModel(name='FCMToken'),
        migrations.RemoveField(model_name='sitesettings', name='firebase_api_key'),
        migrations.RemoveField(model_name='sitesettings', name='firebase_project_id'),
        migrations.RemoveField(model_name='sitesettings', name='firebase_messaging_sender_id'),
        migrations.RemoveField(model_name='sitesettings', name='firebase_app_id'),
        migrations.RemoveField(model_name='sitesettings', name='firebase_vapid_key'),
    ]
