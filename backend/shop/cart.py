"""Session-based cart helpers."""
from .models import Product

CART_SESSION_KEY = 'yen_cart'


def get_cart(request):
    return request.session.setdefault(CART_SESSION_KEY, {})


def save_cart(request, cart):
    request.session[CART_SESSION_KEY] = cart
    request.session.modified = True


def add_item(request, product_id: int, quantity: int = 1):
    cart = get_cart(request)
    key = str(product_id)
    cart[key] = cart.get(key, 0) + quantity
    save_cart(request, cart)


def remove_item(request, product_id: int):
    cart = get_cart(request)
    cart.pop(str(product_id), None)
    save_cart(request, cart)


def update_item(request, product_id: int, quantity: int):
    cart = get_cart(request)
    if quantity <= 0:
        cart.pop(str(product_id), None)
    else:
        cart[str(product_id)] = quantity
    save_cart(request, cart)


def clear_cart(request):
    request.session[CART_SESSION_KEY] = {}
    request.session.modified = True


def get_cart_items(request):
    """Return list of dicts: {product, quantity, line_total}."""
    cart = get_cart(request)
    if not cart:
        return []
    ids = [int(k) for k in cart]
    products = {p.id: p for p in Product.objects.filter(id__in=ids, is_active=True)}
    items = []
    for pid_str, qty in cart.items():
        product = products.get(int(pid_str))
        if product:
            items.append({
                'product': product,
                'quantity': qty,
                'line_total': product.price * qty,
            })
    return items


def get_cart_totals(request):
    items = get_cart_items(request)
    subtotal = sum(i['line_total'] for i in items)
    count = sum(i['quantity'] for i in items)
    return {'items': items, 'subtotal': subtotal, 'count': count}
