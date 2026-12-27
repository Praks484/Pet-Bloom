from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import (
    User, PetProfile, ProviderProfile, ProviderVerification,
    ProviderAvailability, ServiceCategory, Service, Booking, Payment,
    Review, PetHealthRecord, ProductCategory, Product, Order, OrderItem,
)


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("Pet Bloom", {"fields": ("full_name", "phone_number", "role", "address")}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Pet Bloom", {"fields": ("email", "full_name", "role")}),
    )


admin.site.register([
    PetProfile, ProviderProfile, ProviderVerification, ProviderAvailability,
    ServiceCategory, Service, Booking, Payment, Review, PetHealthRecord,
    ProductCategory, Product, Order, OrderItem,
])