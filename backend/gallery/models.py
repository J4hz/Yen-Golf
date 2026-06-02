from django.db import models
from django.utils.text import slugify


class GalleryAlbum(models.Model):
    ALBUM_TYPES = [
        ('tournament', 'Tournament'),
        ('cohort', 'Cohort'),
        ('milestone', 'Milestone'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    album_type = models.CharField(max_length=20, choices=ALBUM_TYPES, default='milestone')
    date = models.DateField()
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='gallery/covers/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date', 'order']
        verbose_name = 'Gallery Album'
        verbose_name_plural = 'Gallery Albums'

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    @property
    def photo_count(self):
        return self.photos.count()

    @property
    def cover(self):
        if self.cover_image:
            return self.cover_image
        first = self.photos.first()
        return first.image if first else None


class GalleryPhoto(models.Model):
    album = models.ForeignKey(GalleryAlbum, on_delete=models.CASCADE, related_name='photos')
    image = models.ImageField(upload_to='gallery/photos/')
    caption = models.CharField(max_length=300, blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name = 'Photo'
        verbose_name_plural = 'Photos'

    def __str__(self):
        return f"{self.album.title} — photo {self.order}"
