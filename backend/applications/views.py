from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, BasePermission
from rest_framework.views import APIView
from django.db.models import Sum

from .models import Application
from .serializers import ApplicationSerializer
from .services import AllocationEngine
from notifications.models import Notification
from hostels.models import Hostel, Room

# Custom Permission to keep code DRY (Don't Repeat Yourself)
class IsAdminRole(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ['ADMIN', 'SUPERADMIN']

class ApplicationViewSet(viewsets.ModelViewSet):
    serializer_class = ApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        """
        Students see their own requests; Admins see the global pipeline.
        """
        user = self.request.user
        if user.role in ['ADMIN', 'SUPERADMIN']:
            return Application.objects.all().order_by('-created_at')
        return Application.objects.filter(student=user).order_by('-created_at')

    def perform_create(self, serializer):
        """
        Logic for initial submission: assign user and trigger alert.
        """
        application = serializer.save(student=self.request.user)

        # Trigger System Notification for the student
        Notification.objects.create(
            user=self.request.user,
            title="Application Received",
            message=f"Your request for {application.program} housing is now PENDING review.",
            is_read=False
        )

    @action(detail=True, methods=['post'], permission_classes=[IsAdminRole])
    def process(self, request, pk=None):
        """
        Admin-only endpoint to trigger the algorithmic allocation engine.
        """
        application = self.get_object()

        if application.application_status == 'ALLOCATED':
            return Response(
                {"detail": "This student already has an active room assignment."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Execute the heavy lifting in the Allocation Engine service
        result = AllocationEngine.allocate_hostel(application)

        if result['success']:
            # Create notification about the success
            Notification.objects.create(
                user=application.student,
                title="Room Allocated!",
                message=f"Congratulations! You have been assigned to {result.get('room_number')}.",
                is_read=False
            )
            return Response(result, status=status.HTTP_200_OK)

        return Response(result, status=status.HTTP_400_BAD_REQUEST)

class AdminDashboardStatsView(APIView):
    permission_classes = [IsAdminRole]

    def get(self, request):
        """
        Aggregates system-wide data for the Admin Dashboard.
        """
        # 1. Pipeline Metrics
        total_apps = Application.objects.count()
        pending_apps = Application.objects.filter(application_status='PENDING').count()
        allocated_apps = Application.objects.filter(application_status='ALLOCATED').count()

        # 2. Infrastructure Metrics
        total_hostels = Hostel.objects.count()

        # Aggregate all bed data across all rooms in one query
        room_stats = Room.objects.aggregate(
            total_capacity=Sum('bed_capacity'),
            total_occupied=Sum('occupied_beds')
        )

        total_capacity = room_stats['total_capacity'] or 0
        total_occupied = room_stats['total_occupied'] or 0
        available_beds = total_capacity - total_occupied

        # Safety check for division by zero
        occupancy_rate = 0
        if total_capacity > 0:
            occupancy_rate = round((total_occupied / total_capacity) * 100, 1)

        return Response({
            "applications": {
                "total": total_apps,
                "pending": pending_apps,
                "allocated": allocated_apps
            },
            "infrastructure": {
                "total_hostels": total_hostels,
                "total_beds": total_capacity,
                "occupied_beds": total_occupied,
                "available_beds": available_beds,
                "occupancy_rate_percent": occupancy_rate
            }
        }, status=status.HTTP_200_OK)