# YEN Golf — Django Web Application

A full-stack web application for YEN Golf, Kenya's premier golf training academy. Django serves all pages as HTML templates — there is no separate frontend framework.

## Tech Stack

**Backend**
- Django 4.2 + Django REST Framework
- PostgreSQL (psycopg2)
- Django Unfold (enhanced admin UI)
- WhiteNoise (static file serving)
- Celery + Redis (async tasks)
- python-decouple (environment config)
- Pillow (image handling)

**Frontend**
- Django HTML templates (`backend/templates/`)
- Vanilla CSS (`backend/static/css/main.css`) — YEN red theme
- Vanilla JS (`backend/static/js/main.js`) — slider, counter, FAQ, mobile menu
- Fonts: Marcellus (headings), DM Sans (body)

**Payments**
- Kotani Pay — M-Pesa STK Push
- Paystack — card payments

## Brand Colors

| Role | Hex |
|---|---|
| Primary | `#EC1B24` |
| Primary Dark | `#A60E14` |
| Accent | `#A9191F` |
| Text Dark | `#320204` |
| Gold | `#C8A96E` |

All colors are editable from Django admin via **SiteSettings**.

## Project Structure

```
windsurf-project/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── templates/              # Django HTML templates (all pages)
│   │   ├── base.html
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── cohorts.html
│   │   ├── cohort-signup.html
│   │   ├── events.html
│   │   ├── tours.html
│   │   ├── faq.html
│   │   ├── contact.html
│   │   ├── testimonials.html
│   │   ├── newsletters.html
│   │   ├── partnerships.html
│   │   ├── shop.html / shop-*.html
│   │   ├── tournament-register.html
│   │   ├── packages/
│   │   └── legal/
│   ├── static/
│   │   ├── css/main.css        # All styles
│   │   ├── js/main.js          # All client-side JS
│   │   └── main.css / main.js  # Collected root copies
│   ├── core/                   # Site-wide content & settings
│   │   ├── models.py           # SiteSettings, HeroSlide, Testimonial, FAQ, GolfTour, ...
│   │   ├── context_processors.py  # Injects `site` (SiteSettings) into all templates
│   │   ├── urls.py             # All page routes
│   │   ├── api_urls.py         # REST API routes
│   │   └── views.py
│   ├── cohorts/                # Cohort training programs
│   │   ├── models.py           # CohortPackage, CohortRegistration
│   │   ├── page_urls.py        # /cohort-signup/, /cohort-signup/success/<uuid>/
│   │   └── urls.py             # /api/packages/, /api/registrations/
│   ├── tournaments/            # Golf tournaments
│   │   ├── models.py           # Tournament (tee time slots), TournamentRegistration
│   │   ├── page_urls.py        # /tournaments/<id>/register/
│   │   └── urls.py             # /api/tournaments/
│   ├── shop/                   # Golf merchandise shop
│   │   ├── models.py           # Product, ProductCategory, Order, OrderItem, DeliveryZone
│   │   └── urls.py             # /shop/, /shop/cart/, /shop/checkout/
│   ├── payments/               # Payment processing
│   │   ├── kotani.py           # Kotani Pay / M-Pesa integration
│   │   ├── paystack.py         # Paystack integration
│   │   └── urls.py             # /api/payments/, webhook endpoints
│   └── yengolf/
│       ├── settings.py
│       └── urls.py             # Root URL conf (pages + API)
├── frontend/                   # OBSOLETE — superseded by Django templates
└── frontend-html/              # OBSOLETE — superseded by Django templates
```

## Django Apps

| App | Purpose |
|---|---|
| `core` | SiteSettings, HeroSlides, Testimonials, FAQs, Golf Tours, Newsletters, Partners, Contact |
| `cohorts` | Training packages + registrations with M-Pesa payment |
| `tournaments` | Tournament management, tee time scheduling, group registrations |
| `shop` | Product catalogue, cart, orders, delivery zones |
| `payments` | Kotani Pay + Paystack integration, webhook handling |

## Key Models

**`core.SiteSettings`** — singleton editable from admin. Controls brand colors, all text content, contact info, social links, stats, SEO, Firebase push config, and email notification address.

**`cohorts.CohortRegistration`** — tracks registrant details, preferred training day, and payment status (pending → completed).

**`tournaments.Tournament`** — includes configurable tee time slots (start time, end time, interval). **`TournamentRegistration`** stores desired tee time, group type (individual / 2/3/4-ball), and up to 3 playing partners.

**`shop.Order`** — supports pickup or delivery (with `DeliveryZone`). **`OrderItem`** snapshots product name + price at purchase time.

## Page Routes

| URL | Page |
|---|---|
| `/` | Home |
| `/about/` | About |
| `/cohorts/` | Cohorts listing |
| `/cohorts/<number>/` | Cohort detail |
| `/cohort-signup/` | Registration form |
| `/cohort-signup/success/<uuid>/` | Registration success |
| `/events/` | Events |
| `/tours/` | Golf tours |
| `/faq/` | FAQ |
| `/contact/` | Contact |
| `/testimonials/` | Testimonials |
| `/newsletters/` | Newsletters |
| `/partnerships/` | Partnerships |
| `/packages/golf-park/` | Golf Park package |
| `/packages/handicap/` | Handicap package |
| `/packages/corporate/` | Corporate package |
| `/packages/partner-promo/` | Partner promo package |
| `/shop/` | Shop |
| `/legal/terms/` | Terms |
| `/legal/privacy/` | Privacy Policy |
| `/legal/disclaimer/` | Disclaimer |

## API Endpoints

All REST API routes are prefixed `/api/`.

| Endpoint | Description |
|---|---|
| `GET /api/health/` | Health check |
| `GET /api/settings/` | SiteSettings (public) |
| `GET /api/testimonials/` | Testimonials |
| `GET /api/partners/` | Partners |
| `GET /api/newsletters/` | Newsletters |
| `GET /api/media/` | Media articles |
| `GET /api/past-cohorts/` | Past cohort history |
| `GET /api/packages/` | Cohort packages |
| `POST /api/registrations/register-and-pay/` | Cohort signup + payment |
| `GET /api/registrations/check-payment/` | Poll payment status |
| `GET /api/tournaments/` | Tournaments |
| `POST /api/tournaments/registrations/register-and-pay/` | Tournament signup + payment |
| `POST /api/payments/kotani/webhook/` | Kotani Pay webhook |

## Getting Started

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt

# Configure environment
cp .env.example .env           # fill in DB credentials, payment keys, etc.

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Then visit `http://localhost:8000/` for the site and `http://localhost:8000/admin/` for the admin panel.

> Requires PostgreSQL running locally. Update `DATABASE_URL` in `.env` accordingly.

## Admin

All site content is managed from `/admin/`. Key admin sections:

- **Site Settings** — colors, text, contact info, Firebase config
- **Hero Slides** — home page carousel
- **Cohort Packages** — active training packages and slot capacity
- **Cohort Registrations** — view signups, export CSV
- **Tournaments** — manage events, tee time config
- **Tournament Registrations** — view registrants and playing groups
- **Shop → Products / Orders** — manage catalogue and fulfil orders
- **Email Templates** — customise receipt emails for cohort, tournament, and shop orders
- **FCM Device Tokens** — manage push notification devices
