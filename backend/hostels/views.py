from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Hostel, Room
from .serializers import HostelSerializer, RoomSerializer

class HostelViewSet(viewsets.ModelViewSet):
    queryset = Hostel.objects.all().order_by('-created_at')
    serializer_class = HostelSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        gender = self.request.query_params.get('gender', None)
        if gender is not None:
            queryset = queryset.filter(gender=gender)
        return queryset

class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.all().order_by('room_number')
    serializer_class = RoomSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        hostel_id = self.request.query_params.get('hostel_id', None)
        if hostel_id is not None:
            queryset = queryset.filter(hostel__id=hostel_id)
        return queryset