from django.urls import path
from . import views

urlpatterns = [
    path('sessions/', views.session_create, name='session_create'),
    path('stats/', views.get_stats, name='get_stats'),
]
