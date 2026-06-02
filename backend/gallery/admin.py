from django.contrib import admin
from django.utils.html import format_html
from unfold.admin import ModelAdmin, TabularInline
from .models import GalleryAlbum, GalleryPhoto


class GalleryPhotoInline(TabularInline):
    model = GalleryPhoto
    extra = 3
    fields = ['image', 'caption', 'order']


@admin.register(GalleryAlbum)
class GalleryAlbumAdmin(ModelAdmin):
    list_display = ['title', 'album_type', 'date', 'photo_count_col', 'is_active']
    list_editable = ['is_active']
    list_filter = ['album_type', 'is_active']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['created_at']
    inlines = [GalleryPhotoInline]

    fieldsets = (
        ('Album Info', {'fields': ('title', 'slug', 'album_type', 'date', 'description')}),
        ('Cover Image', {'fields': ('cover_image',)}),
        ('Settings', {'fields': ('is_active', 'order')}),
        ('Timestamps', {'fields': ('created_at',), 'classes': ('collapse',)}),
    )

    def photo_count_col(self, obj):
        return f'{obj.photo_count} photos'
    photo_count_col.short_description = 'Photos'
