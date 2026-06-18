import uuid
from django.db import models
from django.conf import settings
from hostels.models import Hostel, Room

class Application(models.Model):
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
        ('ALLOCATED', 'Allocated')
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='applications')
    program = models.CharField(max_length=100)
    level = models.PositiveIntegerField()
    special_needs = models.BooleanField(default=False)

    application_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')

    # Nullable fields because they are only populated AFTER successful allocation
    allocated_hostel = models.ForeignKey(Hostel, on_delete=models.SET_NULL, null=True, blank=True)
    allocated_room = models.ForeignKey(Room, on_delete=models.SET_NULL, null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} - {self.application_status}"