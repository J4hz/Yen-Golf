from django.urls import path
from .views import tournament_register, tournament_register_success, download_tournament_tee_sheet

urlpatterns = [
    path('events/<int:pk>/register/', tournament_register, name='tournament-register'),
    path('events/register/success/<uuid:pk>/', tournament_register_success, name='tournament-register-success'),
    path('events/<int:pk>/tee-sheet/', download_tournament_tee_sheet, name='tournament-tee-sheet'),
]
