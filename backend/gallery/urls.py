from django.urls import path
from . import views

urlpatterns = [
    path('gallery/', views.gallery_list, name='gallery'),
    path('gallery/<slug:slug>/', views.gallery_album, name='gallery-album'),
]
