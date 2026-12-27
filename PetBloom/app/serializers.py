from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from .models import ProviderProfile, Service, User


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    role = serializers.ChoiceField(
        choices=[("PET_OWNER", "Pet Owner"), ("SERVICE_PROVIDER", "Service Provider")],
        default="PET_OWNER",
    )

    class Meta:
        model = User
        fields = ["id", "username", "full_name", "phone_number", "email", "role", "password"]
        read_only_fields = ["username"]
        extra_kwargs = {"full_name": {"required": True, "allow_blank": False}}

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("This email is already registered.")
        return value

    def validate_phone_number(self, value):
        return value or None

    @transaction.atomic
    def create(self, validated_data):
        user = User.objects.create_user(username=validated_data["email"], **validated_data)
        if user.role == "SERVICE_PROVIDER":
            ProviderProfile.objects.create(user=user, business_name=user.full_name)
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        account = User.objects.filter(email__iexact=data["email"]).first()
        user = account and authenticate(username=account.username, password=data["password"])
        if not user:
            raise serializers.ValidationError("Invalid email or password.")
        refresh = RefreshToken.for_user(user)
        return {
            "message": "Login successful.",
            "user": ProfileSerializer(user).data,
            "tokens": {
                "access_token": str(refresh.access_token),
                "refresh_token": str(refresh),
            },
        }


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "full_name", "email", "phone_number", "role"]


class ServiceSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source="provider.business_name", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = Service
        fields = ["id", "provider_name", "name", "category", "category_name",
                  "description", "price", "duration_minutes", "capacity", "is_active"]