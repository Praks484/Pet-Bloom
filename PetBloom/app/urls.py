from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (register_view, login_view, profile_view,
                    service_list, service_create)

urlpatterns = [
    path("register/", register_view, name="register"),
    path("login/", login_view, name="login"),
    path("profile/", profile_view, name="profile"),
    path("services/", service_list, name="service-list"),
    path("services/create/", service_create, name="service-create"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
]