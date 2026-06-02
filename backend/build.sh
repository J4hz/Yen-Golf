#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate

# Load initial data only on first deploy (when database is empty)
python manage.py shell -c "
from django.contrib.auth.models import User
import sys
sys.exit(0 if User.objects.exists() else 1)
" || python manage.py loaddata fixtures/db_dump.json
