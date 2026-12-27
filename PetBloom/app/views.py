from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from .models import Service, ProviderProfile
from .permissions import role_required
from .serializers import (RegisterSerializer, LoginSerializer,
                          ProfileSerializer, ServiceSerializer)


@api_view(["POST"])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"message": "Registration successful.",
                         "user": RegisterSerializer(user).data},
                        status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([AllowAny])
def login_view(request):
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        return Response(serializer.validated_data, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def profile_view(request):
    return Response(ProfileSerializer(request.user).data)


@api_view(["GET"])
@permission_classes([AllowAny])
def service_list(request):
    services = Service.objects.filter(is_active=True)
    category = request.query_params.get("category")
    if category:
                services = services.filter(category__name__iexact=category)
    return Response(ServiceSerializer(services, many=True).data)


@api_view(["POST"])
@permission_classes([role_required("SERVICE_PROVIDER")])
def service_create(request):
    provider, _ = ProviderProfile.objects.get_or_create(
        user=request.user,
        defaults={"business_name": request.user.full_name or request.user.username},
    )
    serializer = ServiceSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(provider=provider)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)