from django.contrib import admin
from django.utils.html import format_html
from unfold.admin import ModelAdmin, TabularInline
from .models import ProductCategory, Product, ProductImage, DeliveryZone, Order, OrderItem


class ProductImageInline(TabularInline):
    model = ProductImage
    extra = 1
    fields = ['image', 'alt_text', 'is_primary', 'order']


class OrderItemInline(TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ['product_name', 'quantity', 'unit_price', 'line_total_col']
    fields = ['product_name', 'quantity', 'unit_price', 'line_total_col']

    def line_total_col(self, obj):
        return f"KES {obj.line_total:,}"
    line_total_col.short_description = 'Line Total'

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(ProductCategory)
class ProductCategoryAdmin(ModelAdmin):
    list_display = ['name', 'slug', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Product)
class ProductAdmin(ModelAdmin):
    list_display = ['name', 'category', 'price_col', 'stock', 'is_featured', 'is_active']
    list_editable = ['is_featured', 'is_active', 'stock']
    list_filter = ['category', 'is_active', 'is_featured']
    search_fields = ['name', 'description', 'sku']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at', 'updated_at']
    inlines = [ProductImageInline]

    fieldsets = (
        ('Product Info', {'fields': ('name', 'slug', 'category', 'sku')}),
        ('Description', {'fields': ('short_description', 'description')}),
        ('Pricing', {'fields': ('price', 'compare_at_price')}),
        ('Inventory', {'fields': ('stock',)}),
        ('Settings', {'fields': ('is_active', 'is_featured')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )

    def price_col(self, obj):
        if obj.on_sale:
            return format_html(
                'KES {} <s style="color:#9ca3af;font-size:.85em">KES {}</s>',
                f'{obj.price:,}', f'{obj.compare_at_price:,}',
            )
        return f"KES {obj.price:,}"
    price_col.short_description = 'Price'


@admin.register(DeliveryZone)
class DeliveryZoneAdmin(ModelAdmin):
    list_display = ['name', 'charge', 'estimated_days', 'order', 'is_active']
    list_editable = ['charge', 'order', 'is_active']


@admin.register(Order)
class OrderAdmin(ModelAdmin):
    list_display = ['short_id', 'full_name', 'total_col', 'delivery_type', 'payment_status', 'status', 'created_at']
    list_filter = ['status', 'payment_status', 'delivery_type', 'created_at']
    search_fields = ['full_name', 'email', 'phone_number', 'paystack_reference']
    readonly_fields = ['id', 'subtotal', 'total', 'delivery_charge', 'paystack_reference', 'created_at', 'updated_at']
    inlines = [OrderItemInline]

    fieldsets = (
        ('Customer', {'fields': ('id', 'full_name', 'email', 'phone_number')}),
        ('Delivery', {'fields': ('delivery_type', 'delivery_zone', 'delivery_address', 'delivery_charge')}),
        ('Totals', {'fields': ('subtotal', 'total')}),
        ('Payment', {'fields': ('payment_status', 'paystack_reference')}),
        ('Fulfilment', {'fields': ('status', 'notes')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )

    def short_id(self, obj):
        return str(obj.id)[:8].upper()
    short_id.short_description = 'Order ID'

    def total_col(self, obj):
        return f"KES {obj.total:,}"
    total_col.short_description = 'Total'

    def has_add_permission(self, request):
        return False
