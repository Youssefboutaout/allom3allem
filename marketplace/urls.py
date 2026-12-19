from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("healthz/", views.healthz, name="healthz"),
    path("api/workers/", views.workers_api, name="workers_api"),
    path("api/requests/", views.requests_api, name="requests_api"),
]