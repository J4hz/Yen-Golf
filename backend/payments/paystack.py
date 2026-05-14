import hmac
import hashlib
import logging
import requests
from django.conf import settings
from django.utils import timezone

logger = logging.getLogger(__name__)


class PaystackService:
    BASE_URL = 'https://api.paystack.co'

    @classmethod
    def _secret_key(cls):
        return getattr(settings, 'PAYSTACK_SECRET_KEY', '')

    @classmethod
    def _headers(cls):
        return {
            'Authorization': f'Bearer {cls._secret_key()}',
            'Content-Type': 'application/json',
        }

    @classmethod
    def generate_reference(cls, payment_type: str) -> str:
        ts = timezone.now().strftime('%Y%m%d%H%M%S%f')[:18]
        return f'YENGOLF-{payment_type.upper()}-{ts}'

    @classmethod
    def initialize(cls, email: str, amount_kes: int, reference: str, callback_url: str, metadata: dict = None):
        """
        Initialize a Paystack transaction.
        Paystack amounts are in kobo (1/100 of KES), so multiply by 100.
        Returns {'success': True, 'authorization_url': ..., 'reference': ...}
        """
        if not cls._secret_key():
            raise ValueError('PAYSTACK_SECRET_KEY is not configured')

        payload = {
            'email': email,
            'amount': amount_kes * 100,
            'reference': reference,
            'callback_url': callback_url,
            'currency': 'KES',
            'metadata': metadata or {},
        }
        try:
            resp = requests.post(
                f'{cls.BASE_URL}/transaction/initialize',
                json=payload,
                headers=cls._headers(),
                timeout=30,
            )
            resp.raise_for_status()
            data = resp.json()
            if data.get('status'):
                return {
                    'success': True,
                    'authorization_url': data['data']['authorization_url'],
                    'reference': data['data']['reference'],
                }
            return {'success': False, 'error': data.get('message', 'Initialization failed')}
        except requests.exceptions.RequestException as e:
            logger.error(f'Paystack initialize error: {e}')
            return {'success': False, 'error': str(e)}

    @classmethod
    def verify(cls, reference: str):
        """
        Verify a Paystack transaction.
        Returns {'success': True/False, 'status': 'completed'|'failed', 'amount_kes': int}
        """
        if not cls._secret_key():
            raise ValueError('PAYSTACK_SECRET_KEY is not configured')

        try:
            resp = requests.get(
                f'{cls.BASE_URL}/transaction/verify/{reference}',
                headers=cls._headers(),
                timeout=30,
            )
            resp.raise_for_status()
            data = resp.json()
            tx = data.get('data', {})
            if data.get('status') and tx.get('status') == 'success':
                return {
                    'success': True,
                    'status': 'completed',
                    'amount_kes': tx.get('amount', 0) // 100,
                }
            return {
                'success': False,
                'status': 'failed',
                'error': tx.get('gateway_response', 'Payment was not successful'),
            }
        except requests.exceptions.RequestException as e:
            logger.error(f'Paystack verify error: {e}')
            return {'success': False, 'status': 'failed', 'error': str(e)}

    @classmethod
    def verify_webhook_signature(cls, payload_bytes: bytes, signature: str) -> bool:
        """Verify Paystack webhook HMAC-SHA512 signature."""
        secret = cls._secret_key()
        if not secret:
            return False
        expected = hmac.new(secret.encode('utf-8'), payload_bytes, hashlib.sha512).hexdigest()
        return hmac.compare_digest(expected, signature or '')
