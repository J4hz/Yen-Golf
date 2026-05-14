"""
python manage.py load_images

Downloads and attaches images to:
  - SiteSettings   (welcome_image, about_image)
  - Tournaments    (image field)
  - PastCohorts    (thumbnail field)
  - Products       (ProductImage records — primary image per product)

Image sources:
  - YEN website (golf.yenafrica.net) for site / event content
  - Unsplash CDN  for product shots (IDs pre-verified reachable)
"""
import os
import tempfile
import urllib.request
from django.core.files import File
from django.core.management.base import BaseCommand

YEN = 'https://golf.yenafrica.net/assets/images'
UNS = 'https://images.unsplash.com'

# Each entry: (url, local_filename)
SITE_IMAGES = {
    'welcome': (f'{YEN}/resource/golfpark-26-03.jpg',    'welcome.jpg'),
    'about':   (f'{YEN}/banner/wingroup.jpg',             'about.jpg'),
}

TOURNAMENT_IMAGES = [
    (f'{YEN}/resource/biblesociety.jpg', 'tournament-biblesociety.jpg'),
    (f'{YEN}/resource/handicup2025.jpg', 'tournament-handicup.jpg'),
    (f'{YEN}/resource/26apr-home.jpg',   'tournament-training.jpg'),
    (f'{YEN}/banner/wingroup-home.jpg',  'tournament-wingroup.jpg'),
]

COHORT_IMAGES = [
    (f'{YEN}/portfolio/portfolio-vid-2.jpg', 'cohort-thumb-1.jpg'),
    (f'{YEN}/portfolio/portfolio-vid-3.jpg', 'cohort-thumb-2.jpg'),
    (f'{YEN}/portfolio/portfolio-vid-4.jpg', 'cohort-thumb-3.jpg'),
    (f'{YEN}/portfolio/portfolio-vid-5.jpg', 'cohort-thumb-4.jpg'),
    (f'{YEN}/portfolio/portfolio-vid-6.jpg', 'cohort-thumb-5.jpg'),
    (f'{YEN}/portfolio/yen-tv47.jpg',         'cohort-thumb-6.jpg'),
    (f'{YEN}/resource/congratulations.jpg',   'cohort-thumb-7.jpg'),
]

# product slug → (unsplash_photo_id, local_filename, alt_text)
PRODUCT_IMAGES = {
    'yen-starter-golf-set': (
        'photo-1592919505780-303950717480',
        'yen-starter-set.jpg',
        'YEN Golf Starter Set — Complete 12-Club Package',
    ),
    'wilson-ultra-xd-driver': (
        'photo-1559827260-dc66d52bef19',
        'wilson-ultra-xd-driver.jpg',
        'Wilson Ultra XD 460cc Driver',
    ),
    'callaway-strata-iron-set': (
        'photo-1559827260-dc66d52bef19',
        'callaway-strata-irons.jpg',
        'Callaway Strata Iron Set 5–SW',
    ),
    'odyssey-white-hot-putter': (
        'photo-1516026672322-bc52d61a55d5',
        'odyssey-white-hot-putter.jpg',
        'Odyssey White Hot Blade Putter',
    ),
    'yen-golf-stand-bag': (
        'photo-1600965962361-9035dbfd1c50',
        'yen-golf-stand-bag.jpg',
        'YEN Golf Stand Bag — 14 Dividers',
    ),
    'titleist-cart-bag': (
        'photo-1553361371-9b22f78e8b1d',
        'titleist-cart-bag.jpg',
        'Titleist Cart Bag — 10 Pockets',
    ),
    'titleist-pro-v1-dozen': (
        'photo-1596496050827-8299e0220de1',
        'titleist-pro-v1.jpg',
        'Titleist Pro V1 Golf Balls — Dozen',
    ),
    'wilson-duo-soft-dozen': (
        'photo-1531315396756-905d68d21b56',
        'wilson-duo-soft.jpg',
        'Wilson Duo Soft+ Golf Balls — Dozen',
    ),
    'golf-glove-mens': (
        'photo-1608032077018-c9aad9565d29',
        'golf-glove-mens.jpg',
        "Men's Cabretta Leather Golf Glove",
    ),
    'divot-tool-ball-marker': (
        'photo-1550439062-609e1531270e',
        'divot-tool-ball-marker.jpg',
        'Stainless Steel Divot Tool & Ball Marker Set',
    ),
    'golf-tee-pack-50': (
        'photo-1550439062-609e1531270e',
        'golf-tee-pack.jpg',
        'Golf Tee Pack — 50 Mixed-Length Hardwood Tees',
    ),
    'yen-golf-polo': (
        'photo-1571945153237-4929e783af4a',
        'yen-golf-polo.jpg',
        'YEN Golf Polo Shirt — Moisture-Wicking Performance',
    ),
    'yen-golf-cap': (
        'photo-1588361035994-295e21daa761',
        'yen-golf-cap.jpg',
        'YEN Golf Adjustable Cap',
    ),
}


def _fetch(url, filename):
    """Download url → (tmp_path, Django File) or (None, None) on failure."""
    try:
        with urllib.request.urlopen(url, timeout=12) as resp:
            suffix = os.path.splitext(filename)[1] or '.jpg'
            tmp = tempfile.NamedTemporaryFile(delete=False, suffix=suffix)
            tmp.write(resp.read())
            tmp.flush()
            tmp.close()
            return tmp.name, File(open(tmp.name, 'rb'), name=filename)
    except Exception as e:
        return None, None


def _cleanup(tmp_path):
    try:
        if tmp_path:
            os.unlink(tmp_path)
    except Exception:
        pass


class Command(BaseCommand):
    help = 'Download and attach images to site settings, tournaments, cohorts, and products'

    def handle(self, *args, **options):
        self._load_site_images()
        self._load_tournament_images()
        self._load_cohort_images()
        self._load_product_images()
        self.stdout.write(self.style.SUCCESS('All images loaded.'))

    # ─── Site Settings ────────────────────────────────────────────────────────

    def _load_site_images(self):
        from core.models import SiteSettings
        site = SiteSettings.get()
        changed = False

        if not site.welcome_image:
            url, fname = SITE_IMAGES['welcome']
            tmp, img = _fetch(url, fname)
            if img:
                site.welcome_image.save(fname, img, save=False)
                img.close()
                _cleanup(tmp)
                changed = True
                self.stdout.write(f'  Set welcome_image: {fname}')
            else:
                self.stdout.write(self.style.WARNING('  Could not fetch welcome image'))
        else:
            self.stdout.write('  welcome_image already set — skipped')

        if not site.about_image:
            url, fname = SITE_IMAGES['about']
            tmp, img = _fetch(url, fname)
            if img:
                site.about_image.save(fname, img, save=False)
                img.close()
                _cleanup(tmp)
                changed = True
                self.stdout.write(f'  Set about_image: {fname}')
            else:
                self.stdout.write(self.style.WARNING('  Could not fetch about image'))
        else:
            self.stdout.write('  about_image already set — skipped')

        if changed:
            site.save()

    # ─── Tournament Images ────────────────────────────────────────────────────

    def _load_tournament_images(self):
        from tournaments.models import Tournament
        for i, t in enumerate(Tournament.objects.filter(image='').order_by('date')):
            url, fname = TOURNAMENT_IMAGES[i % len(TOURNAMENT_IMAGES)]
            tmp, img = _fetch(url, fname)
            if img:
                t.image.save(fname, img, save=False)
                img.close()
                _cleanup(tmp)
                t.save()
                self.stdout.write(f'  Tournament image set: {t.name}')
            else:
                self.stdout.write(self.style.WARNING(f'  Could not fetch image for tournament: {t.name}'))

    # ─── Cohort Thumbnails ────────────────────────────────────────────────────

    def _load_cohort_images(self):
        from core.models import PastCohort
        cohorts = list(PastCohort.objects.filter(thumbnail='').order_by('-cohort_number'))
        for i, cohort in enumerate(cohorts):
            url, fname = COHORT_IMAGES[i % len(COHORT_IMAGES)]
            tmp, img = _fetch(url, fname)
            if img:
                cohort.thumbnail.save(fname, img, save=False)
                img.close()
                _cleanup(tmp)
                cohort.save()
                self.stdout.write(f'  Cohort thumbnail set: Cohort {cohort.cohort_number}')
            else:
                self.stdout.write(self.style.WARNING(f'  Could not fetch thumbnail for Cohort {cohort.cohort_number}'))

    # ─── Product Images ───────────────────────────────────────────────────────

    def _load_product_images(self):
        from shop.models import Product, ProductImage

        for slug, (photo_id, fname, alt) in PRODUCT_IMAGES.items():
            try:
                product = Product.objects.get(slug=slug)
            except Product.DoesNotExist:
                self.stdout.write(self.style.WARNING(f'  Product not found: {slug}'))
                continue

            if ProductImage.objects.filter(product=product).exists():
                self.stdout.write(f'  Images already exist for: {product.name}')
                continue

            url = f'{UNS}/{photo_id}?auto=format&fit=crop&w=800&q=80'
            tmp, img = _fetch(url, fname)
            if img:
                pi = ProductImage(product=product, alt_text=alt, is_primary=True, order=1)
                pi.image.save(fname, img, save=False)
                img.close()
                _cleanup(tmp)
                pi.save()
                self.stdout.write(f'  Product image saved: {product.name}')
            else:
                self.stdout.write(self.style.WARNING(f'  Could not fetch image for: {product.name}'))
