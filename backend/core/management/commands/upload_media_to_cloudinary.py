import os
import cloudinary.uploader
from django.core.management.base import BaseCommand
from django.conf import settings


class Command(BaseCommand):
    help = 'Upload all local media files to Cloudinary'

    def handle(self, *args, **options):
        media_root = settings.MEDIA_ROOT
        if not os.path.exists(media_root):
            self.stdout.write(self.style.ERROR(f'MEDIA_ROOT not found: {media_root}'))
            return

        uploaded = 0
        skipped = 0
        errors = 0

        for dirpath, _, filenames in os.walk(media_root):
            for filename in filenames:
                local_path = os.path.join(dirpath, filename)
                # public_id is the path relative to MEDIA_ROOT, without extension
                rel_path = os.path.relpath(local_path, media_root).replace('\\', '/')
                public_id, _ = os.path.splitext(rel_path)

                try:
                    cloudinary.uploader.upload(
                        local_path,
                        public_id=public_id,
                        overwrite=False,
                        resource_type='auto',
                    )
                    self.stdout.write(f'  Uploaded: {rel_path}')
                    uploaded += 1
                except Exception as e:
                    if 'already exists' in str(e).lower():
                        skipped += 1
                    else:
                        self.stdout.write(self.style.ERROR(f'  Error {rel_path}: {e}'))
                        errors += 1

        self.stdout.write(self.style.SUCCESS(
            f'\nDone — {uploaded} uploaded, {skipped} already existed, {errors} errors'
        ))
