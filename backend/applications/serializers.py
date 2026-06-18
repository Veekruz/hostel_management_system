from rest_framework import serializers
from .models import Application

class ApplicationSerializer(serializers.ModelSerializer):
    # Make these read-only so students can't maliciously allocate themselves a room
    application_status = serializers.ReadOnlyField()
    allocated_hostel_name = serializers.CharField(source='allocated_hostel.name', read_only=True)
    allocated_room_number = serializers.CharField(source='allocated_room.room_number', read_only=True)

    class Meta:
        model = Application
        fields = [
            'id', 'student', 'program', 'level', 'special_needs',
            'application_status', 'allocated_hostel', 'allocated_room',
            'allocated_hostel_name', 'allocated_room_number', 'created_at'
        ]
        read_only_fields = ['student', 'allocated_hostel', 'allocated_room']