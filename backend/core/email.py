import logging
from django.core.mail import EmailMultiAlternatives
from django.conf import settings

logger = logging.getLogger(__name__)

_BASE_URL = getattr(settings, 'SITE_BASE_URL', 'http://localhost:8000')

# ── Shared receipt styles ──────────────────────────────────────────────────────

_STYLE = """
body{font-family:Arial,sans-serif;background:#f5f5f5;margin:0;padding:0;}
.wrap{max-width:600px;margin:32px auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);}
.header{background:#EC1B24;padding:28px 32px;}
.header h1{color:#fff;margin:0;font-size:22px;font-weight:700;letter-spacing:.5px;}
.header p{color:rgba(255,255,255,.85);margin:4px 0 0;font-size:13px;}
.body{padding:28px 32px;}
.greeting{font-size:16px;color:#222;margin-bottom:12px;}
.intro{font-size:14px;color:#555;margin-bottom:20px;line-height:1.6;}
table.receipt{width:100%;border-collapse:collapse;margin:16px 0;}
table.receipt th{background:#f5f5f5;padding:10px 12px;text-align:left;font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.4px;border-bottom:2px solid #eee;}
table.receipt td{padding:10px 12px;font-size:14px;color:#222;border-bottom:1px solid #f0f0f0;}
table.receipt tr:last-child td{border-bottom:none;}
.total-row td{font-weight:700;font-size:15px;background:#fff8f8;color:#EC1B24;}
.info-table{width:100%;border-collapse:collapse;margin:16px 0;}
.info-table td{padding:7px 4px;font-size:14px;color:#333;vertical-align:top;}
.info-table td:first-child{color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.4px;width:140px;}
.closing{font-size:14px;color:#555;margin-top:20px;line-height:1.6;}
.canva-btn{display:inline-block;margin-top:16px;padding:10px 20px;border:2px solid #EC1B24;color:#EC1B24;text-decoration:none;border-radius:5px;font-size:13px;font-weight:600;}
.divider{border:none;border-top:1px solid #eee;margin:20px 0;}
.footer{background:#f9f9f9;border-top:1px solid #eee;padding:16px 32px;font-size:11px;color:#aaa;text-align:center;line-height:1.8;}
"""

_ADMIN_STYLE = """
body{font-family:Arial,sans-serif;background:#f5f5f5;margin:0;padding:0;}
.wrap{max-width:560px;margin:32px auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);}
.header{background:#EC1B24;padding:24px 32px;}
.header h1{color:#fff;margin:0;font-size:20px;font-weight:700;}
.header p{color:rgba(255,255,255,.85);margin:4px 0 0;font-size:13px;}
.body{padding:28px 32px;}
.row{display:flex;padding:8px 0;border-bottom:1px solid #f0f0f0;}
.row:last-child{border-bottom:none;}
.label{width:160px;flex-shrink:0;font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.5px;padding-top:2px;}
.value{font-size:14px;color:#222;word-break:break-word;}
.btn{display:inline-block;margin-top:20px;padding:10px 22px;background:#EC1B24;color:#fff;text-decoration:none;border-radius:5px;font-size:14px;font-weight:600;}
.footer{background:#f9f9f9;border-top:1px solid #eee;padding:14px 32px;font-size:11px;color:#aaa;text-align:center;}
"""

# ── Internal helpers ───────────────────────────────────────────────────────────

def _get_template(template_type: str):
    from .models import EmailTemplate
    tpl, _ = EmailTemplate.objects.get_or_create(
        template_type=template_type,
        defaults={
            'subject': 'Your YEN Golf Receipt — {reference}',
            'greeting': 'Dear {customer_name},',
            'intro_text': 'Thank you for your payment. Please find your receipt below.',
            'closing_text': 'If you have any questions, please contact us at {contact_email} or call {contact_phone}.',
        }
    )
    return tpl


def _site():
    from .models import SiteSettings
    return SiteSettings.get()


def _send_email(subject: str, recipient: str, html: str, text: str):
    try:
        msg = EmailMultiAlternatives(
            subject=subject,
            body=text,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[recipient],
        )
        msg.attach_alternative(html, 'text/html')
        msg.send()
        logger.info(f"Email sent to {recipient}: {subject}")
    except Exception as e:
        logger.warning(f"Email failed to {recipient}: {e}")


def _build_html(header_title, header_sub, greeting, intro, receipt_html, closing, canva_url=''):
    site = _site()
    canva_section = ''
    if canva_url:
        canva_section = (
            f'<hr class="divider">'
            f'<p style="font-size:13px;color:#888;">View our official receipt template:</p>'
            f'<a href="{canva_url}" class="canva-btn" target="_blank">View Receipt Template</a>'
        )
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"/>
<style>{_STYLE}</style></head><body>
<div class="wrap">
  <div class="header"><h1>{header_title}</h1><p>{header_sub}</p></div>
  <div class="body">
    <p class="greeting">{greeting}</p>
    <p class="intro">{intro}</p>
    {receipt_html}
    {canva_section}
    <p class="closing">{closing}</p>
  </div>
  <div class="footer">
    {site.site_name} &bull; {site.contact_phone} &bull; {site.contact_email}<br/>
    {site.contact_address}<br/>
    {site.footer_copyright}
  </div>
</div></body></html>"""


def _info_rows(rows):
    trs = ''.join(
        f'<tr><td>{label}</td><td>{value}</td></tr>'
        for label, value in rows if value
    )
    return f'<table class="info-table">{trs}</table>'


# ── Admin notification helpers ─────────────────────────────────────────────────

def _admin_html(header_title, header_sub, rows, admin_link):
    rows_html = ''.join(
        f'<div class="row"><div class="label">{label}</div><div class="value">{value}</div></div>'
        for label, value in rows if value
    )
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"/>
<style>{_ADMIN_STYLE}</style></head><body>
<div class="wrap">
  <div class="header"><h1>{header_title}</h1><p>{header_sub}</p></div>
  <div class="body">{rows_html}
    <a class="btn" href="{admin_link}">View in Admin</a>
  </div>
  <div class="footer">YEN Golf Admin Notification &mdash; Do not reply to this email.</div>
</div></body></html>"""


def _admin_text(header_title, rows, admin_link):
    lines = [header_title, '-' * len(header_title)]
    for label, value in rows:
        if value:
            lines.append(f"{label}: {value}")
    lines += ['', f'View in Admin: {admin_link}']
    return '\n'.join(lines)


def _send_admin(subject, html, text):
    site = _site()
    if site.admin_notification_email:
        _send_email(subject, site.admin_notification_email, html, text)


# ── Admin notification emails ──────────────────────────────────────────────────

def notify_cohort_signup(registration):
    pkg = registration.package
    cohort_num = getattr(pkg, 'current_cohort_number', '')
    pkg_name = getattr(pkg, 'name', '')
    admin_link = f"{_BASE_URL}/admin/cohorts/cohortregistration/{registration.pk}/change/"
    rows = [
        ('Name', registration.full_name),
        ('Email', registration.email),
        ('Phone', registration.phone_number),
        ('Package', pkg_name),
        ('Cohort', str(cohort_num)),
        ('Preferred Day', registration.preferred_day),
        ('Company', registration.company),
        ('Profession', registration.profession),
        ('Payment', registration.get_payment_status_display()),
    ]
    subject = f"New Cohort Sign-Up — {registration.full_name}"
    html = _admin_html("New Cohort Sign-Up", f"Cohort {cohort_num} · {pkg_name}", rows, admin_link)
    text = _admin_text(subject, rows, admin_link)
    _send_admin(subject, html, text)


def notify_tournament_signup(registration):
    tournament = registration.tournament
    admin_link = f"{_BASE_URL}/admin/tournaments/tournamentregistration/{registration.pk}/change/"
    partners = ', '.join(filter(None, [
        registration.partner_1_name, registration.partner_2_name, registration.partner_3_name,
    ]))
    tee = str(registration.desired_tee_time) if registration.desired_tee_time else ''
    rows = [
        ('Name', registration.full_name),
        ('Email', registration.email),
        ('Phone', registration.phone_number),
        ('Tournament', tournament.name),
        ('Category', registration.get_category_display()),
        ('Group', registration.get_group_type_display()),
        ('Tee Time', tee),
        ('Handicap', registration.handicap),
        ('Partners', partners),
        ('Company', registration.company),
        ('Payment', registration.get_payment_status_display()),
    ]
    subject = f"New Tournament Registration — {registration.full_name}"
    html = _admin_html("New Tournament Registration", tournament.name, rows, admin_link)
    text = _admin_text(subject, rows, admin_link)
    _send_admin(subject, html, text)


def notify_contact_message(msg):
    admin_link = f"{_BASE_URL}/admin/core/contactmessage/{msg.pk}/change/"
    rows = [
        ('Name', msg.name),
        ('Email', msg.email),
        ('Phone', msg.phone),
        ('Subject', msg.subject),
        ('Message', msg.message),
    ]
    subject = f"New Contact Message — {msg.name}: {msg.subject}"
    html = _admin_html("New Contact Message", msg.subject, rows, admin_link)
    text = _admin_text(subject, rows, admin_link)
    _send_admin(subject, html, text)


def notify_order_placed(order):
    admin_link = f"{_BASE_URL}/admin/shop/order/{order.pk}/change/"
    short_id = str(order.pk)[:8].upper()
    items_text = ', '.join(
        f"{item.quantity}x {item.product_name}" for item in order.items.all()
    )
    rows = [
        ('Order ID', short_id),
        ('Name', order.full_name),
        ('Email', order.email),
        ('Phone', order.phone_number),
        ('Delivery', order.get_delivery_type_display()),
        ('Items', items_text),
        ('Subtotal', f"KES {order.subtotal:,}"),
        ('Total', f"KES {order.total:,}"),
        ('Payment', order.get_payment_status_display()),
    ]
    subject = f"New Shop Order #{short_id} — {order.full_name}"
    html = _admin_html("New Shop Order", f"Order #{short_id}", rows, admin_link)
    text = _admin_text(subject, rows, admin_link)
    _send_admin(subject, html, text)


# ── Customer receipt emails ────────────────────────────────────────────────────

def send_receipt_cohort(registration):
    try:
        tpl = _get_template('cohort_receipt')
        if not tpl.is_active:
            return

        site = _site()
        pkg = registration.package
        cohort_num = str(getattr(pkg, 'current_cohort_number', ''))
        pkg_name = getattr(pkg, 'name', '')
        location = getattr(pkg, 'location', '')
        reference = registration.paystack_reference or str(registration.pk)[:8].upper()
        date_str = registration.created_at.strftime('%B %d, %Y')
        amount_str = f"KES {pkg.price_kes:,}"

        ctx = {
            'customer_name': registration.full_name,
            'reference': reference,
            'amount': amount_str,
            'date': date_str,
            'cohort_number': cohort_num,
            'package_name': pkg_name,
            'preferred_day': registration.preferred_day,
            'phone': registration.phone_number,
            'contact_email': site.contact_email,
            'contact_phone': site.contact_phone,
        }

        receipt_html = f"""
        <table class="receipt">
          <thead><tr><th>Description</th><th>Details</th></tr></thead>
          <tbody>
            <tr><td>Package</td><td>{pkg_name}</td></tr>
            <tr><td>Cohort Number</td><td>{cohort_num}</td></tr>
            <tr><td>Location</td><td>{location}</td></tr>
            <tr><td>Preferred Day</td><td>{registration.preferred_day}</td></tr>
            <tr><td>Payment Reference</td><td>{reference}</td></tr>
            <tr><td>Date</td><td>{date_str}</td></tr>
            <tr class="total-row"><td>Amount Paid</td><td>{amount_str}</td></tr>
          </tbody>
        </table>
        {_info_rows([('Name', registration.full_name), ('Email', registration.email), ('Phone', registration.phone_number)])}
        """

        subject = tpl.render_subject(ctx)
        greeting = tpl.render_field('greeting', ctx)
        intro = tpl.render_field('intro_text', ctx)
        closing = tpl.render_field('closing_text', ctx)

        html = _build_html(
            "Payment Receipt",
            f"Cohort {cohort_num} Registration — {date_str}",
            greeting, intro, receipt_html, closing,
            canva_url=tpl.canva_receipt_url,
        )
        text = (
            f"{greeting}\n\n{intro}\n\n"
            f"COHORT REGISTRATION RECEIPT\n----------------------------\n"
            f"Package:    {pkg_name}\nCohort:     {cohort_num}\n"
            f"Location:   {location}\nDay:        {registration.preferred_day}\n"
            f"Reference:  {reference}\nDate:       {date_str}\nAmount:     {amount_str}\n\n"
            f"{closing}\n\n{site.site_name} | {site.contact_phone} | {site.contact_email}"
        )
        _send_email(subject, registration.email, html, text)
    except Exception as e:
        logger.warning(f"Cohort receipt email failed: {e}")


def send_receipt_tournament(registration):
    try:
        tpl = _get_template('tournament_receipt')
        if not tpl.is_active:
            return

        site = _site()
        tournament = registration.tournament
        reference = registration.paystack_reference or str(registration.pk)[:8].upper()
        date_str = registration.created_at.strftime('%B %d, %Y')
        amount_str = f"KES {tournament.entry_fee:,}"
        tee = str(registration.desired_tee_time) if registration.desired_tee_time else 'TBC'
        partners = ', '.join(filter(None, [
            registration.partner_1_name,
            registration.partner_2_name,
            registration.partner_3_name,
        ])) or 'None'
        tournament_date = tournament.date.strftime('%B %d, %Y') if getattr(tournament, 'date', None) else 'TBC'

        ctx = {
            'customer_name': registration.full_name,
            'reference': reference,
            'amount': amount_str,
            'date': date_str,
            'tournament_name': tournament.name,
            'tee_time': tee,
            'group_type': registration.get_group_type_display(),
            'phone': registration.phone_number,
            'contact_email': site.contact_email,
            'contact_phone': site.contact_phone,
        }

        receipt_html = f"""
        <table class="receipt">
          <thead><tr><th>Description</th><th>Details</th></tr></thead>
          <tbody>
            <tr><td>Tournament</td><td>{tournament.name}</td></tr>
            <tr><td>Tournament Date</td><td>{tournament_date}</td></tr>
            <tr><td>Tee Time</td><td>{tee}</td></tr>
            <tr><td>Group Type</td><td>{registration.get_group_type_display()}</td></tr>
            <tr><td>Playing Partners</td><td>{partners}</td></tr>
            <tr><td>Payment Reference</td><td>{reference}</td></tr>
            <tr><td>Registration Date</td><td>{date_str}</td></tr>
            <tr class="total-row"><td>Entry Fee Paid</td><td>{amount_str}</td></tr>
          </tbody>
        </table>
        {_info_rows([('Name', registration.full_name), ('Email', registration.email), ('Phone', registration.phone_number)])}
        """

        subject = tpl.render_subject(ctx)
        greeting = tpl.render_field('greeting', ctx)
        intro = tpl.render_field('intro_text', ctx)
        closing = tpl.render_field('closing_text', ctx)

        html = _build_html(
            "Payment Receipt",
            f"{tournament.name} — {date_str}",
            greeting, intro, receipt_html, closing,
            canva_url=tpl.canva_receipt_url,
        )
        text = (
            f"{greeting}\n\n{intro}\n\n"
            f"TOURNAMENT REGISTRATION RECEIPT\n--------------------------------\n"
            f"Tournament: {tournament.name}\nTee Time:   {tee}\n"
            f"Group:      {registration.get_group_type_display()}\nPartners:   {partners}\n"
            f"Reference:  {reference}\nDate:       {date_str}\nAmount:     {amount_str}\n\n"
            f"{closing}\n\n{site.site_name} | {site.contact_phone} | {site.contact_email}"
        )
        _send_email(subject, registration.email, html, text)
    except Exception as e:
        logger.warning(f"Tournament receipt email failed: {e}")


def send_receipt_order(order):
    try:
        tpl = _get_template('order_receipt')
        if not tpl.is_active:
            return

        site = _site()
        short_id = str(order.pk)[:8].upper()
        reference = order.paystack_reference or short_id
        date_str = order.created_at.strftime('%B %d, %Y')
        amount_str = f"KES {order.total:,}"

        ctx = {
            'customer_name': order.full_name,
            'reference': reference,
            'amount': amount_str,
            'date': date_str,
            'order_id': short_id,
            'delivery_type': order.get_delivery_type_display(),
            'phone': order.phone_number,
            'contact_email': site.contact_email,
            'contact_phone': site.contact_phone,
        }

        items = list(order.items.all())
        item_rows = ''.join(
            f'<tr><td>{i.product_name}</td>'
            f'<td style="text-align:center;">{i.quantity}</td>'
            f'<td style="text-align:right;">KES {i.unit_price:,}</td>'
            f'<td style="text-align:right;">KES {i.line_total:,}</td></tr>'
            for i in items
        )
        items_text = '\n'.join(
            f"  {i.product_name} x{i.quantity}  KES {i.line_total:,}" for i in items
        )
        delivery_detail = (
            f"In-shop pickup — {site.contact_address}"
            if order.delivery_type == 'pickup'
            else f"Delivery to: {order.delivery_address}"
        )

        receipt_html = f"""
        <table class="receipt">
          <thead>
            <tr>
              <th>Item</th>
              <th style="text-align:center;">Qty</th>
              <th style="text-align:right;">Unit Price</th>
              <th style="text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>
            {item_rows}
            <tr><td colspan="3" style="text-align:right;color:#888;font-size:13px;">Subtotal</td>
                <td style="text-align:right;">KES {order.subtotal:,}</td></tr>
            <tr><td colspan="3" style="text-align:right;color:#888;font-size:13px;">Delivery</td>
                <td style="text-align:right;">KES {order.delivery_charge:,}</td></tr>
            <tr class="total-row">
                <td colspan="3" style="text-align:right;">Total Paid</td>
                <td style="text-align:right;">{amount_str}</td></tr>
          </tbody>
        </table>
        {_info_rows([
            ('Order ID', short_id),
            ('Reference', reference),
            ('Date', date_str),
            ('Delivery', delivery_detail),
            ('Name', order.full_name),
            ('Email', order.email),
            ('Phone', order.phone_number),
        ])}
        """

        subject = tpl.render_subject(ctx)
        greeting = tpl.render_field('greeting', ctx)
        intro = tpl.render_field('intro_text', ctx)
        closing = tpl.render_field('closing_text', ctx)

        html = _build_html(
            "Order Receipt",
            f"Order #{short_id} — {date_str}",
            greeting, intro, receipt_html, closing,
            canva_url=tpl.canva_receipt_url,
        )
        text = (
            f"{greeting}\n\n{intro}\n\n"
            f"ORDER RECEIPT\n-------------\n"
            f"Order ID:   {short_id}\nReference:  {reference}\nDate:       {date_str}\n\n"
            f"ITEMS:\n{items_text}\n\n"
            f"Subtotal:   KES {order.subtotal:,}\nDelivery:   KES {order.delivery_charge:,}\n"
            f"TOTAL:      {amount_str}\n\nDelivery: {delivery_detail}\n\n"
            f"{closing}\n\n{site.site_name} | {site.contact_phone} | {site.contact_email}"
        )
        _send_email(subject, order.email, html, text)
    except Exception as e:
        logger.warning(f"Order receipt email failed: {e}")
