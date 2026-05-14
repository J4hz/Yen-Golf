from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CohortPackageViewSet, CohortRegistrationViewSet

router = DefaultRouter()
router.register(r'packages', CohortPackageViewSet)
router.register(r'registrations', CohortRegistrationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
