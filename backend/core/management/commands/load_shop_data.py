"""
python manage.py load_shop_data

Seeds the shop with realistic YEN Golf product categories, products, delivery zones,
and hero slides using real image URLs from golf.yenafrica.net.
"""
import urllib.request
import tempfile
import os
from django.core.files import File
from django.core.management.base import BaseCommand


BASE = 'https://golf.yenafrica.net/assets/images'


def _fetch_image(url, filename):
    """Download a remote image and return a Django File object, or None on failure."""
    try:
        with urllib.request.urlopen(url, timeout=10) as resp:
            suffix = os.path.splitext(filename)[1] or '.jpg'
            tmp = tempfile.NamedTemporaryFile(delete=False, suffix=suffix)
            tmp.write(resp.read())
            tmp.flush()
            return tmp.name, File(open(tmp.name, 'rb'), name=filename)
    except Exception:
        return None, None


class Command(BaseCommand):
    help = 'Seed shop with product categories, products, delivery zones, and hero slides'

    def handle(self, *args, **options):
        self._load_hero_slides()
        self._load_delivery_zones()
        self._load_products()
        self.stdout.write(self.style.SUCCESS('Shop data loaded successfully.'))

    # ─── Hero Slides ──────────────────────────────────────────────────────────

    def _load_hero_slides(self):
        from core.models import HeroSlide

        slides = [
            {
                'subtitle': 'Kenya\'s Premier Golf Program',
                'title': 'Learn Golf. Play Golf.',
                'description': 'Join over 2,000 alumni who have transformed their game through the YEN weekend cohort program.',
                'cta_text': 'Join Cohort 108',
                'cta_url': '/cohort-signup/',
                'order': 1,
                'image_url': f'{BASE}/resource/26apr-home.jpg',
                'image_name': 'hero-1.jpg',
            },
            {
                'subtitle': 'YEN Golf Pro Shop',
                'title': 'Equipment for Every Golfer',
                'description': 'Quality clubs, bags and accessories — delivered within Nairobi or collect in-store.',
                'cta_text': 'Shop Now',
                'cta_url': '/shop/',
                'order': 2,
                'image_url': f'{BASE}/banner/wingroup-home.jpg',
                'image_name': 'hero-2.jpg',
            },
            {
                'subtitle': 'Events & Tournaments',
                'title': 'Compete at YEN Golf Events',
                'description': 'Charity classics, corporate days and open tournaments throughout the year.',
                'cta_text': 'See Events',
                'cta_url': '/events/',
                'order': 3,
                'image_url': f'{BASE}/resource/handicup2025.jpg',
                'image_name': 'hero-3.jpg',
            },
        ]

        for data in slides:
            if HeroSlide.objects.filter(order=data['order']).exists():
                self.stdout.write(f'  Hero slide {data["order"]} already exists.')
                continue
            slide = HeroSlide(
                subtitle=data['subtitle'],
                title=data['title'],
                description=data['description'],
                cta_text=data['cta_text'],
                cta_url=data['cta_url'],
                order=data['order'],
                is_active=True,
            )
            tmp_path, img = _fetch_image(data['image_url'], data['image_name'])
            if img:
                slide.image.save(data['image_name'], img, save=False)
                img.close()
                if tmp_path:
                    try:
                        os.unlink(tmp_path)
                    except Exception:
                        pass
            slide.save()
            self.stdout.write(f'  Created hero slide: {slide.title}')

    # ─── Delivery Zones ───────────────────────────────────────────────────────

    def _load_delivery_zones(self):
        from shop.models import DeliveryZone

        zones = [
            {'name': 'CBD & City Centre', 'charge': 300, 'estimated_days': 'Same day', 'order': 1},
            {'name': 'Westlands & Parklands', 'charge': 350, 'estimated_days': 'Same day', 'order': 2},
            {'name': 'Kilimani & Lavington', 'charge': 350, 'estimated_days': 'Same day', 'order': 3},
            {'name': 'Ngong Road & Dagoretti', 'charge': 400, 'estimated_days': 'Same day', 'order': 4},
            {'name': 'Karen & Langata', 'charge': 500, 'estimated_days': '1–2 days', 'order': 5},
            {'name': 'Kasarani & Thika Road', 'charge': 400, 'estimated_days': 'Same day', 'order': 6},
            {'name': 'Eastlands (Buruburu, Donholm)', 'charge': 400, 'estimated_days': 'Same day', 'order': 7},
            {'name': 'Kiambu Road & Runda', 'charge': 300, 'estimated_days': 'Same day', 'order': 8},
            {'name': 'Rongai & Ngong Town', 'charge': 500, 'estimated_days': '1–2 days', 'order': 9},
            {'name': 'Ruiru & Juja', 'charge': 500, 'estimated_days': '1–2 days', 'order': 10},
        ]

        for data in zones:
            obj, created = DeliveryZone.objects.get_or_create(name=data['name'], defaults=data)
            if created:
                self.stdout.write(f'  Created zone: {obj.name}')

    # ─── Products ─────────────────────────────────────────────────────────────

    def _load_products(self):
        from shop.models import ProductCategory, Product

        # Categories
        cat_data = [
            {'name': 'Golf Clubs', 'slug': 'golf-clubs', 'order': 1},
            {'name': 'Golf Bags', 'slug': 'golf-bags', 'order': 2},
            {'name': 'Accessories', 'slug': 'accessories', 'order': 3},
            {'name': 'Apparel', 'slug': 'apparel', 'order': 4},
        ]
        cats = {}
        for d in cat_data:
            obj, _ = ProductCategory.objects.get_or_create(slug=d['slug'], defaults=d)
            cats[d['slug']] = obj

        products = [
            # ── Golf Clubs ──
            {
                'name': 'YEN Starter Golf Set (Full 12-Club)',
                'slug': 'yen-starter-golf-set',
                'category': 'golf-clubs',
                'short_description': 'Complete beginner set — driver, irons, putter, and bag included.',
                'description': (
                    'The official YEN Golf starter set used in our cohort training programs. '
                    'Includes a 460cc driver, 3-wood, 5-wood, 4–9 irons, pitching wedge, sand wedge, '
                    'and a mallet putter — all in a lightweight stand bag.\n\n'
                    'Ideal for: Cohort participants and beginners starting their golf journey.\n\n'
                    'Shaft: Steel (regular flex available on request)\n'
                    'Grip: Standard rubber grips\n'
                    'Bag: Included — lightweight stand bag with 3 pockets'
                ),
                'price': 45000,
                'compare_at_price': 55000,
                'stock': 8,
                'is_featured': True,
            },
            {
                'name': 'Wilson Ultra XD Driver',
                'slug': 'wilson-ultra-xd-driver',
                'category': 'golf-clubs',
                'short_description': '460cc titanium driver for maximum distance off the tee.',
                'description': (
                    'The Wilson Ultra XD Driver features a 460cc titanium head and a lightweight graphite shaft '
                    'for explosive distance. The oversized face increases the sweet spot, forgiving off-centre hits.\n\n'
                    'Loft: 10.5°\nShaft: Graphite, Regular Flex\nHandedness: Right-handed'
                ),
                'price': 12500,
                'stock': 5,
                'is_featured': True,
            },
            {
                'name': 'Callaway Strata Iron Set (5-SW)',
                'slug': 'callaway-strata-iron-set',
                'category': 'golf-clubs',
                'short_description': 'Wide-sole irons with deep undercut cavity — ideal for high handicappers.',
                'description': (
                    'The Callaway Strata iron set (5-iron through Sand Wedge) delivers maximum forgiveness '
                    'through a wide sole and deep undercut cavity. Consistent distance and easy launch for '
                    'beginners and improvers.\n\n'
                    'Included: 5, 6, 7, 8, 9 irons + Pitching Wedge + Sand Wedge\n'
                    'Shaft: Steel, Regular\nGrip: Standard'
                ),
                'price': 18000,
                'compare_at_price': 22000,
                'stock': 4,
                'is_featured': False,
            },
            {
                'name': 'Odyssey White Hot Putter',
                'slug': 'odyssey-white-hot-putter',
                'category': 'golf-clubs',
                'short_description': 'Tour-proven blade putter with White Hot insert for soft, consistent feel.',
                'description': (
                    'One of the most trusted putters on tour. The Odyssey White Hot 2-Ball blade features '
                    'the legendary White Hot insert that provides an incredibly soft feel and consistent roll.\n\n'
                    'Length: 34 inches\nHead: Blade\nInsert: White Hot urethane'
                ),
                'price': 8500,
                'stock': 6,
            },
            # ── Golf Bags ──
            {
                'name': 'YEN Golf Stand Bag',
                'slug': 'yen-golf-stand-bag',
                'category': 'golf-bags',
                'short_description': 'Lightweight 14-divider stand bag with dual straps — branded YEN Golf.',
                'description': (
                    'The official YEN Golf branded stand bag. 14 full-length dividers keep clubs organised '
                    'and protected. Dual shoulder straps distribute weight evenly. Includes 5 pockets, '
                    'umbrella holder, and glove attachment.\n\n'
                    'Weight: 2.3 kg\nColour: Black/Red\nPockets: 5 (including insulated cooler pocket)'
                ),
                'price': 9500,
                'compare_at_price': 12000,
                'stock': 12,
                'is_featured': True,
            },
            {
                'name': 'Titleist Cart Bag',
                'slug': 'titleist-cart-bag',
                'category': 'golf-bags',
                'short_description': 'Premium 14-way cart bag with 10 pockets and cart strap channel.',
                'description': (
                    'The Titleist Players 4 Cart Bag is designed for maximum storage and organisation. '
                    '14 full-length dividers, cart strap channel, 10 pockets including a waterproof valuables pocket.\n\n'
                    'Weight: 2.8 kg\nColour: Navy/White\nPockets: 10'
                ),
                'price': 18500,
                'stock': 3,
            },
            # ── Accessories ──
            {
                'name': 'Titleist Pro V1 Golf Balls (Dozen)',
                'slug': 'titleist-pro-v1-dozen',
                'category': 'accessories',
                'short_description': 'The world\'s #1 tour ball. Exceptional distance, drop-and-stop control.',
                'description': (
                    'The Titleist Pro V1 is the most played ball on professional tours worldwide. '
                    '3-piece urethane construction delivers exceptional distance off the tee with soft feel '
                    'and precise spin control around the greens.\n\n'
                    'Pack: 1 dozen (12 balls)\nConstruction: 3-piece\nCover: Urethane'
                ),
                'price': 3800,
                'stock': 25,
                'is_featured': True,
            },
            {
                'name': 'Wilson Duo Soft+ Golf Balls (Dozen)',
                'slug': 'wilson-duo-soft-dozen',
                'category': 'accessories',
                'short_description': 'Ultra-low compression 2-piece ball — longest, softest feel available.',
                'description': (
                    'The Wilson Duo Soft+ has the lowest compression rating of any 2-piece ball, '
                    'delivering a remarkably soft feel and extra distance for moderate swing speeds.\n\n'
                    'Pack: 1 dozen (12 balls)\nConstruction: 2-piece\nCompression: 29'
                ),
                'price': 1800,
                'stock': 30,
            },
            {
                'name': 'Golf Glove (Men\'s, Regular)',
                'slug': 'golf-glove-mens',
                'category': 'accessories',
                'short_description': 'Cabretta leather palm glove for a secure, natural grip in all conditions.',
                'description': (
                    'Premium cabretta leather palm glove with perforated back panel for breathability. '
                    'Velcro closure for a snug, adjustable fit.\n\n'
                    'Material: Cabretta leather palm / synthetic back\n'
                    'Sizes available: S, M, L, XL (specify in notes at checkout)'
                ),
                'price': 1200,
                'stock': 20,
            },
            {
                'name': 'Golf Divot Tool & Ball Marker Set',
                'slug': 'divot-tool-ball-marker',
                'category': 'accessories',
                'short_description': 'Stainless steel magnetic divot tool with YEN Golf ball marker.',
                'description': (
                    'Keep the green in perfect condition with this stainless steel magnetic divot repair tool. '
                    'Includes a YEN Golf branded magnetic ball marker. Compact and clips to glove or belt.\n\n'
                    'Material: Stainless steel\nFinish: Brushed chrome\nIncludes: Divot tool + magnetic ball marker'
                ),
                'price': 800,
                'compare_at_price': 1200,
                'stock': 40,
            },
            {
                'name': 'Golf Tee Pack (50 pcs — Mixed Lengths)',
                'slug': 'golf-tee-pack-50',
                'category': 'accessories',
                'short_description': 'Hardwood tees in 54mm, 70mm, and 83mm lengths — 50 tees per pack.',
                'description': (
                    'Hardwood golf tees in three lengths for every club. The 83mm extra-long tees are ideal '
                    'for modern large-head drivers; 54mm suits fairway woods and hybrids.\n\n'
                    'Quantities: 20× 83mm, 20× 70mm, 10× 54mm\nMaterial: Hardwood\nColour: Natural'
                ),
                'price': 350,
                'stock': 60,
            },
            # ── Apparel ──
            {
                'name': 'YEN Golf Polo Shirt',
                'slug': 'yen-golf-polo',
                'category': 'apparel',
                'short_description': 'Moisture-wicking performance polo with embroidered YEN Golf logo.',
                'description': (
                    'The official YEN Golf polo shirt. Made from 100% moisture-wicking polyester fabric '
                    'that keeps you cool and dry on the course. Tailored fit with 3-button placket.\n\n'
                    'Material: 100% polyester moisture-wick\nColours: White, Black, Navy (specify in notes)\n'
                    'Sizes: S, M, L, XL, XXL (specify in notes at checkout)'
                ),
                'price': 2500,
                'compare_at_price': 3500,
                'stock': 30,
                'is_featured': True,
            },
            {
                'name': 'YEN Golf Cap',
                'slug': 'yen-golf-cap',
                'category': 'apparel',
                'short_description': 'Adjustable structured cap with embroidered YEN Golf logo — one size fits all.',
                'description': (
                    'Show your YEN Golf pride on the course with this premium structured cap. '
                    'Embroidered YEN Golf logo on front. Adjustable velcro back strap.\n\n'
                    'Material: Cotton twill\nColours: Black, White, Navy\nFit: Adjustable'
                ),
                'price': 1500,
                'stock': 35,
            },
        ]

        for data in products:
            cat = cats.get(data.pop('category'))
            slug = data['slug']
            if Product.objects.filter(slug=slug).exists():
                self.stdout.write(f'  Product already exists: {data["name"]}')
                continue
            product = Product.objects.create(category=cat, **data)
            self.stdout.write(f'  Created product: {product.name}')
