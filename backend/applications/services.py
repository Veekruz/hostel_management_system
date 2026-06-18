from django.db import transaction
from django.db.models import F
from hostels.models import Hostel
from .models import Application
from notifications.models import Notification

class AllocationEngine:
    @staticmethod
    @transaction.atomic
    def allocate_hostel(application):
        student_user = application.student

        # 1. We need the student's gender to match them to the right hostel
        try:
            student_profile = student_user.student_profile
        except Exception:
            return {"success": False, "message": "Student profile missing. Cannot determine gender."}

        # 2. Filter active hostels matching the student's gender
        eligible_hostels = Hostel.objects.filter(
            gender=student_profile.gender,
            status='ACTIVE'
        )

        if not eligible_hostels.exists():
            return {"success": False, "message": f"No active hostels found for gender: {student_profile.gender}"}

        # 3. Find the first available room with empty beds
        for hostel in eligible_hostels:
            # F() expressions allow database-level comparisons safely
            available_room = hostel.rooms.filter(occupied_beds__lt=F('bed_capacity')).first()

            if available_room:
                # 4. Perform the Allocation
                available_room.occupied_beds += 1
                available_room.save()

                application.allocated_hostel = hostel
                application.allocated_room = available_room
                application.application_status = 'ALLOCATED'
                application.save()

                # Trigger Notification to the Student
                Notification.objects.create(
                    user=student_user,
                    title="Hostel Allocated!",
                    message=f"Congratulations! You have been allocated to {hostel.name}, Room {available_room.room_number}."
                )

                return {
                    "success": True,
                    "message": "Allocation successful!",
                    "hostel": hostel.name,
                    "room": available_room.room_number
                }

        return {"success": False, "message": "No available beds left in eligible hostels."}