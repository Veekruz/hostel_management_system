from rest_framework import serializers
from .models import Hostel, Room

class RoomSerializer(serializers.ModelSerializer):
    available_beds = serializers.ReadOnlyField()

    class Meta:
        model = Room
        fields = ['id', 'hostel', 'room_number', 'bed_capacity', 'occupied_beds', 'available_beds']

class HostelSerializer(serializers.ModelSerializer):
    rooms = RoomSerializer(many=True, read_only=True)

    class Meta:
        model = Hostel
        fields = ['id', 'name', 'gender', 'description', 'total_rooms', 'status', 'rooms', 'created_at']