from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse


def api_health_check(request):
    return JsonResponse({'status': 'healthy', 'message': 'YEN Golf API is running', 'version': '1.0.0'})


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', api_health_check, name='api_health_check'),
    # REST API routes
    path('api/', include('cohorts.urls')),
    path('api/', include('tournaments.urls')),
    path('api/', include('payments.urls')),
    path('api/', include('core.api_urls')),
    # Page routes
    path('', include('cohorts.page_urls')),
    path('', include('tournaments.page_urls')),
    path('', include('payments.page_urls')),
    path('', include('shop.urls')),
    path('', include('gallery.urls')),
    path('', include('core.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
