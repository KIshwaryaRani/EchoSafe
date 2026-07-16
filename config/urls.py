"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render
from django.conf import settings
from django.conf.urls.static import static

# Page handlers
def index_view(request):
    return render(request, 'index.html')

def sos_view(request):
    return render(request, 'sos.html')

def fake_call_view(request):
    return render(request, 'fake-call.html')

def evidence_view(request):
    return render(request, 'evidence.html')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    path('', index_view, name='home'),
    path('sos.html', sos_view, name='sos'),
    path('fake-call.html', fake_call_view, name='fake_call'),
    path('evidence.html', evidence_view, name='evidence'),
] + static(settings.STATIC_URL, document_root=settings.BASE_DIR / 'EchoSafe')