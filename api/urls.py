from django.urls import path
from . import views

urlpatterns = [
    path('status/', views.api_status, name='api_status'),
    path('sos-log/', views.log_sos, name='log_sos'),
]