from django.urls import path
from . import views

urlpatterns = [
    path('shop/', views.shop_home, name='shop'),
    path('shop/cart/', views.cart_view, name='shop-cart'),
    path('shop/cart/add/<int:pk>/', views.cart_add, name='shop-cart-add'),
    path('shop/cart/remove/<int:pk>/', views.cart_remove, name='shop-cart-remove'),
    path('shop/cart/update/', views.cart_update, name='shop-cart-update'),
    path('shop/checkout/', views.checkout, name='shop-checkout'),
    path('shop/order/<uuid:pk>/success/', views.order_success, name='shop-order-success'),
    path('shop/payment/status/<str:reference>/', views.shop_payment_status_json, name='shop-payment-status-json'),
    path('shop/<slug:slug>/', views.product_detail, name='shop-product'),
]
