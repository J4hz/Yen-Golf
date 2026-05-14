from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TournamentViewSet, TournamentRegistrationViewSet

router = DefaultRouter()
router.register(r'tournaments', TournamentViewSet)
router.register(r'registrations', TournamentRegistrationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
