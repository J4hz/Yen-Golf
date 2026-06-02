from django.shortcuts import render, get_object_or_404
from .models import GalleryAlbum


def gallery_list(request):
    album_type = request.GET.get('type')
    albums = GalleryAlbum.objects.filter(is_active=True).prefetch_related('photos')
    if album_type in ('tournament', 'cohort', 'milestone'):
        albums = albums.filter(album_type=album_type)
    return render(request, 'gallery.html', {
        'albums': albums,
        'active_type': album_type,
    })


def gallery_album(request, slug):
    album = get_object_or_404(GalleryAlbum, slug=slug, is_active=True)
    photos = album.photos.all()
    return render(request, 'gallery-album.html', {
        'album': album,
        'photos': photos,
    })
