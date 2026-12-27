from django.db.models import ProtectedError
from rest_framework import serializers, status, viewsets
from rest_framework.response import Response

from .models import PetProfile
from .permissions import role_required


class PetSerializer(serializers.ModelSerializer):
    class Meta:
        model = PetProfile
        fields = ["id", "name", "species", "breed", "gender", "date_of_birth",
                  "weight_kg", "profile_image", "description"]


class PetViewSet(viewsets.ModelViewSet):
    serializer_class = PetSerializer
    permission_classes = [role_required("PET_OWNER")]

    def get_queryset(self):  # owners only see their own pets
        return PetProfile.objects.filter(owner=self.request.user).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def destroy(self, request, *args, **kwargs):
        try:
            return super().destroy(request, *args, **kwargs)
        except ProtectedError:
            return Response({"detail": "This pet has bookings and cannot be deleted."},
                            status=status.HTTP_400_BAD_REQUEST)