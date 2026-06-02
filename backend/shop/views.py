from django import forms
from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse

from .cart import add_item, remove_item, update_item, clear_cart, get_cart_totals
from .models import Product, ProductCategory, DeliveryZone, Order, OrderItem


# ─── Shop & Product Pages ─────────────────────────────────────────────────────

def shop_home(request):
    categories = ProductCategory.objects.filter(is_active=True)
    products = Product.objects.filter(is_active=True).prefetch_related('images')
    cat_slug = request.GET.get('category')
    active_category = None
    if cat_slug:
        active_category = categories.filter(slug=cat_slug).first()
        if active_category:
            products = products.filter(category=active_category)
    cart = get_cart_totals(request)
    return render(request, 'shop.html', {
        'categories': categories,
        'products': products,
        'active_category': active_category,
        'cart_count': cart['count'],
    })


def product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug, is_active=True)
    related = Product.objects.filter(
        category=product.category, is_active=True
    ).exclude(pk=product.pk)[:4]
    cart = get_cart_totals(request)
    return render(request, 'shop-product.html', {
        'product': product,
        'related': related,
        'cart_count': cart['count'],
    })


# ─── Cart ─────────────────────────────────────────────────────────────────────

def cart_view(request):
    cart = get_cart_totals(request)
    return render(request, 'shop-cart.html', {'cart': cart, 'cart_count': cart['count']})


def cart_add(request, pk):
    if request.method == 'POST':
        try:
            qty = max(1, int(request.POST.get('quantity', 1)))
        except (ValueError, TypeError):
            qty = 1
        add_item(request, pk, qty)
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            cart = get_cart_totals(request)
            return JsonResponse({'cart_count': cart['count'], 'ok': True})
    return redirect('shop-cart')


def cart_remove(request, pk):
    remove_item(request, pk)
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        cart = get_cart_totals(request)
        return JsonResponse({'cart_count': cart['count'], 'ok': True})
    return redirect('shop-cart')


def cart_update(request):
    if request.method == 'POST':
        for key, val in request.POST.items():
            if key.startswith('qty_'):
                try:
                    pid = int(key[4:])
                    qty = int(val)
                    update_item(request, pid, qty)
                except (ValueError, TypeError):
                    pass
    return redirect('shop-cart')


# ─── Checkout Form ────────────────────────────────────────────────────────────

class CheckoutForm(forms.Form):
    full_name = forms.CharField(
        max_length=200,
        widget=forms.TextInput(attrs={'class': 'form-input', 'placeholder': 'Full name'}),
    )
    email = forms.EmailField(
        widget=forms.EmailInput(attrs={'class': 'form-input', 'placeholder': 'your@email.com'}),
    )
    phone_number = forms.CharField(
        max_length=15,
        widget=forms.TextInput(attrs={'class': 'form-input', 'placeholder': '+254XXXXXXXXX or 07XXXXXXXX'}),
    )
    delivery_type = forms.ChoiceField(
        choices=[('pickup', 'In-Shop Pickup (Free)'), ('delivery', 'Delivery within Nairobi')],
        widget=forms.RadioSelect(attrs={'class': 'delivery-radio'}),
        initial='pickup',
    )
    delivery_zone = forms.ModelChoiceField(
        queryset=DeliveryZone.objects.none(),
        required=False,
        empty_label='Select your area',
        widget=forms.Select(attrs={'class': 'form-select', 'id': 'id_delivery_zone'}),
    )
    delivery_address = forms.CharField(
        required=False,
        widget=forms.Textarea(attrs={
            'class': 'form-textarea', 'rows': 3,
            'placeholder': 'Street address, estate, landmark, building name...',
        }),
    )

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['delivery_zone'].queryset = DeliveryZone.objects.filter(is_active=True)

    def clean(self):
        cleaned = super().clean()
        if cleaned.get('delivery_type') == 'delivery':
            if not cleaned.get('delivery_zone'):
                self.add_error('delivery_zone', 'Please select your delivery area.')
            if not cleaned.get('delivery_address', '').strip():
                self.add_error('delivery_address', 'Please enter your delivery address.')
        return cleaned


# ─── Checkout View ────────────────────────────────────────────────────────────

def checkout(request):
    cart = get_cart_totals(request)
    if not cart['items']:
        return redirect('shop')

    zones = DeliveryZone.objects.filter(is_active=True)

    if request.method == 'POST':
        form = CheckoutForm(request.POST)
        if form.is_valid():
            cd = form.cleaned_data
            zone = cd.get('delivery_zone')
            delivery_charge = zone.charge if zone else 0
            subtotal = cart['subtotal']
            total = subtotal + delivery_charge

            order = Order.objects.create(
                full_name=cd['full_name'],
                email=cd['email'],
                phone_number=cd['phone_number'],
                delivery_type=cd['delivery_type'],
                delivery_zone=zone,
                delivery_address=cd.get('delivery_address', ''),
                delivery_charge=delivery_charge,
                subtotal=subtotal,
                total=total,
                payment_status='pending',
                status='pending',
            )

            for item in cart['items']:
                OrderItem.objects.create(
                    order=order,
                    product=item['product'],
                    product_name=item['product'].name,
                    quantity=item['quantity'],
                    unit_price=item['product'].price,
                )

            clear_cart(request)

            # M-Pesa STK Push
            if getattr(settings, 'MPESA_CONSUMER_KEY', ''):
                from payments.daraja import DarajaService
                from payments.models import Payment
                from django.urls import reverse as url_reverse
                try:
                    reference = DarajaService.generate_reference('shop')
                    base_url = getattr(settings, 'SITE_BASE_URL', 'http://localhost:8000').rstrip('/')
                    callback_url = f'{base_url}/api/payments/mpesa/callback/'
                    result = DarajaService.stk_push(
                        phone=cd['phone_number'],
                        amount=total,
                        reference=reference,
                        description='YEN Pro Shop',
                        callback_url=callback_url,
                    )
                    if result['success']:
                        Payment.objects.create(
                            payment_type='shop',
                            amount_kes=total,
                            phone_number=cd['phone_number'],
                            paystack_reference=reference,
                            mpesa_checkout_request_id=result['checkout_request_id'],
                            order=order,
                        )
                        order.paystack_reference = reference
                        order.payment_status = 'processing'
                        order.save(update_fields=['paystack_reference', 'payment_status', 'updated_at'])
                        return redirect(f"{url_reverse('payment-pending')}?reference={reference}")
                except Exception as e:
                    import logging
                    logging.getLogger(__name__).warning(f'Daraja STK Push failed: {e}')

            try:
                from core.email import send_receipt_order, notify_order_placed
                send_receipt_order(order)
                notify_order_placed(order)
            except Exception:
                pass
            return redirect('shop-order-success', pk=order.pk)
    else:
        form = CheckoutForm()

    return render(request, 'shop-checkout.html', {
        'form': form,
        'cart': cart,
        'zones': zones,
        'cart_count': cart['count'],
    })


# ─── Order Pages ─────────────────────────────────────────────────────────────

def order_success(request, pk):
    order = get_object_or_404(Order, pk=pk)
    return render(request, 'shop-order-success.html', {'order': order})


def shop_payment_status_json(request, reference):
    try:
        order = Order.objects.get(paystack_reference=reference)
        return JsonResponse({
            'status': order.payment_status,
            'is_completed': order.payment_status == 'completed',
            'is_failed': order.payment_status == 'failed',
        })
    except Order.DoesNotExist:
        return JsonResponse({'status': 'not_found'}, status=404)


