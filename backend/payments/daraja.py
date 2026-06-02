import base64
import logging
import re
import requests
from datetime import datetime
from django.conf import settings
from django.utils import timezone

logger = logging.getLogger(__name__)


class DarajaService:
    SANDBOX_BASE = 'https://sandbox.safaricom.co.ke'
    LIVE_BASE = 'https://api.safaricom.co.ke'

    @classmethod
    def _base_url(cls):
        return cls.LIVE_BASE if getattr(settings, 'MPESA_ENV', 'sandbox') == 'live' else cls.SANDBOX_BASE

    @classmethod
    def generate_reference(cls, payment_type: str) -> str:
        ts = timezone.now().strftime('%Y%m%d%H%M%S%f')[:18]
        return f'YENGOLF-{payment_type.upper()}-{ts}'

    @classmethod
    def format_phone(cls, phone: str) -> str:
        """Normalize any Kenyan number to 2547XXXXXXXX."""
        phone = re.sub(r'[\s\-\(\)]', '', phone)
        if phone.startswith('+'):
            phone = phone[1:]
        if phone.startswith('0'):
            phone = '254' + phone[1:]
        return phone

    @classmethod
    def _get_access_token(cls):
        key = getattr(settings, 'MPESA_CONSUMER_KEY', '')
        secret = getattr(settings, 'MPESA_CONSUMER_SECRET', '')
        if not key or not secret:
            logger.error('MPESA_CONSUMER_KEY or MPESA_CONSUMER_SECRET not configured')
            return None
        cred = base64.b64encode(f'{key}:{secret}'.encode()).decode()
        try:
            resp = requests.get(
                f'{cls._base_url()}/oauth/v1/generate?grant_type=client_credentials',
                headers={'Authorization': f'Basic {cred}'},
                timeout=30,
            )
            resp.raise_for_status()
            return resp.json().get('access_token')
        except requests.RequestException as e:
            logger.error(f'Daraja auth error: {e}')
            return None

    @classmethod
    def _timestamp(cls) -> str:
        return datetime.now().strftime('%Y%m%d%H%M%S')

    @classmethod
    def _password(cls, timestamp: str) -> str:
        shortcode = getattr(settings, 'MPESA_SHORTCODE', '')
        passkey = getattr(settings, 'MPESA_PASSKEY', '')
        return base64.b64encode(f'{shortcode}{passkey}{timestamp}'.encode()).decode()

    @classmethod
    def stk_push(cls, phone: str, amount: int, reference: str, description: str, callback_url: str):
        """
        Initiate M-Pesa STK Push to the given phone number.
        Returns {'success': True, 'checkout_request_id': ..., 'customer_message': ...}
        or      {'success': False, 'error': ...}
        """
        token = cls._get_access_token()
        if not token:
            return {'success': False, 'error': 'Could not authenticate with M-Pesa'}

        shortcode = getattr(settings, 'MPESA_SHORTCODE', '')
        timestamp = cls._timestamp()
        payload = {
            'BusinessShortCode': shortcode,
            'Password': cls._password(timestamp),
            'Timestamp': timestamp,
            'TransactionType': 'CustomerPayBillOnline',
            'Amount': int(amount),
            'PartyA': cls.format_phone(phone),
            'PartyB': shortcode,
            'PhoneNumber': cls.format_phone(phone),
            'CallBackURL': callback_url,
            'AccountReference': reference[:12],
            'TransactionDesc': description[:13],
        }
        try:
            resp = requests.post(
                f'{cls._base_url()}/mpesa/stkpush/v1/processrequest',
                json=payload,
                headers={
                    'Authorization': f'Bearer {token}',
                    'Content-Type': 'application/json',
                },
                timeout=30,
            )
            resp.raise_for_status()
            data = resp.json()
            if str(data.get('ResponseCode')) == '0':
                return {
                    'success': True,
                    'checkout_request_id': data.get('CheckoutRequestID', ''),
                    'merchant_request_id': data.get('MerchantRequestID', ''),
                    'customer_message': data.get('CustomerMessage', 'Check your phone for the M-Pesa prompt.'),
                }
            return {
                'success': False,
                'error': data.get('errorMessage') or data.get('ResponseDescription', 'STK Push failed'),
            }
        except requests.RequestException as e:
            logger.error(f'Daraja STK Push error: {e}')
            return {'success': False, 'error': str(e)}

    @classmethod
    def query_stk_status(cls, checkout_request_id: str):
        """
        Query the result of a pending STK Push by CheckoutRequestID.
        Returns {'success': True/False, 'result_code': str, 'result_desc': str}
        """
        token = cls._get_access_token()
        if not token:
            return {'success': False, 'error': 'Could not authenticate with M-Pesa'}

        shortcode = getattr(settings, 'MPESA_SHORTCODE', '')
        timestamp = cls._timestamp()
        payload = {
            'BusinessShortCode': shortcode,
            'Password': cls._password(timestamp),
            'Timestamp': timestamp,
            'CheckoutRequestID': checkout_request_id,
        }
        try:
            resp = requests.post(
                f'{cls._base_url()}/mpesa/stkpushquery/v1/query',
                json=payload,
                headers={
                    'Authorization': f'Bearer {token}',
                    'Content-Type': 'application/json',
                },
                timeout=30,
            )
            resp.raise_for_status()
            data = resp.json()
            result_code = str(data.get('ResultCode', ''))
            return {
                'success': result_code == '0',
                'result_code': result_code,
                'result_desc': data.get('ResultDesc', ''),
            }
        except requests.RequestException as e:
            logger.error(f'Daraja query error: {e}')
            return {'success': False, 'error': str(e)}
