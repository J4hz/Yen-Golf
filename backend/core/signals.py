import logging
from django.db.models.signals import post_save
from django.dispatch import receiver

logger = logging.getLogger(__name__)


def _notify_fcm(title, body, data=None):
    try:
        from .fcm import send_notification
        send_notification(title, body, data)
    except Exception as e:
        logger.warning(f"FCM notification failed: {e}")


@receiver(post_save, sender='cohorts.CohortRegistration')
def cohort_signup_notification(sender, instance, created, **kwargs):
    if not created:
        return
    cohort_num = getattr(getattr(instance, 'package', None), 'current_cohort_number', '')
    _notify_fcm(
        "New Cohort Sign-Up",
        f"{instance.full_name} registered for Cohort {cohort_num}",
        {"type": "cohort_signup", "id": str(instance.pk)},
    )
    try:
        from .email import notify_cohort_signup
        notify_cohort_signup(instance)
    except Exception as e:
        logger.warning(f"Cohort signup email failed: {e}")


@receiver(post_save, sender='tournaments.TournamentRegistration')
def tournament_signup_notification(sender, instance, created, **kwargs):
    if not created:
        return
    tournament_title = getattr(getattr(instance, 'tournament', None), 'name', 'tournament')
    _notify_fcm(
        "New Tournament Registration",
        f"{instance.full_name} registered for {tournament_title}",
        {"type": "tournament_signup", "id": str(instance.pk)},
    )
    try:
        from .email import notify_tournament_signup
        notify_tournament_signup(instance)
    except Exception as e:
        logger.warning(f"Tournament signup email failed: {e}")


@receiver(post_save, sender='core.ContactMessage')
def contact_message_notification(sender, instance, created, **kwargs):
    if not created:
        return
    try:
        from .email import notify_contact_message
        notify_contact_message(instance)
    except Exception as e:
        logger.warning(f"Contact message email failed: {e}")


@receiver(post_save, sender='shop.Order')
def order_placed_notification(sender, instance, created, **kwargs):
    if not created:
        return
    _notify_fcm(
        "New Shop Order",
        f"Order #{str(instance.pk)[:8].upper()} placed by {instance.full_name} — KES {instance.total}",
        {"type": "shop_order", "id": str(instance.pk)},
    )
    try:
        from .email import notify_order_placed
        notify_order_placed(instance)
    except Exception as e:
        logger.warning(f"Order email failed: {e}")
