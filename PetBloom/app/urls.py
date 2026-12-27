from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from .pet_views import PetViewSet
from .views import (register_view, login_view, profile_view,
                    service_list, service_create)

router = DefaultRouter()
router.register("pets", PetViewSet, basename="pet")

urlpatterns = [
    path("register/", register_view, name="register"),
    path("login/", login_view, name="login"),
    path("profile/", profile_view, name="profile"),
    path("services/", service_list, name="service-list"),
    path("services/create/", service_create, name="service-create"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
] + router.urls