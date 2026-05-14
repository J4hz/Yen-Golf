"""
Firebase Cloud Messaging utility.

Reads FIREBASE_CREDENTIALS_PATH from settings (path to serviceAccountKey.json).
Gracefully skips sending if credentials are not configured.
"""
import logging
from django.conf import settings

logger = logging.getLogger(__name__)

_app = None


def _get_app():
    global _app
    if _app is not None:
        return _app
    creds_path = getattr(settings, 'FIREBASE_CREDENTIALS_PATH', '')
    if not creds_path:
        return None
    try:
        import firebase_admin
        from firebase_admin import credentials
        if not firebase_admin._apps:
            cred = credentials.Certificate(creds_path)
            _app = firebase_admin.initialize_app(cred)
        else:
            _app = firebase_admin.get_app()
        return _app
    except Exception as e:
        logger.error(f"Firebase init failed: {e}")
        return None


def send_notification(title: str, body: str, data: dict = None):
    """Send a push notification to all active FCM tokens."""
    app = _get_app()
    if app is None:
        logger.debug("FCM not configured — skipping push notification")
        return

    from firebase_admin import messaging
    from .models import FCMToken

    tokens = list(FCMToken.objects.filter(is_active=True).values_list('token', flat=True))
    if not tokens:
        return

    notification = messaging.Notification(title=title, body=body)
    failed = []

    for token in tokens:
        msg = messaging.Message(
            notification=notification,
            data={str(k): str(v) for k, v in (data or {}).items()},
            token=token,
            webpush=messaging.WebpushConfig(
                notification=messaging.WebpushNotification(title=title, body=body),
            ),
        )
        try:
            messaging.send(msg)
        except messaging.UnregisteredError:
            failed.append(token)
        except Exception as e:
            logger.warning(f"FCM send failed for token {token[:20]}: {e}")

    if failed:
        FCMToken.objects.filter(token__in=failed).update(is_active=False)
        logger.info(f"Deactivated {len(failed)} unregistered FCM token(s)")
