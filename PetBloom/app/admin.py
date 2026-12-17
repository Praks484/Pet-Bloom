from django.contrib import admin
from .models import (User, PetProfile, ProviderProfile, Service, Availability,
                     Booking, Product, Order, OrderItem, Payment, Review)

admin.site.register([User, PetProfile, ProviderProfile, Service, Availability,
                     Booking, Product, Order, OrderItem, Payment, Review])