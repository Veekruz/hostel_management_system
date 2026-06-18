from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer, StudentProfileSerializer, AdminProfileSerializer
from .models import StudentProfile, AdminProfile

class CustomTokenObtainPairView(TokenObtainPairView):
    """
    Unified login endpoint.
    Frontend passes 'username' (Matric Number OR Admin ID) and 'password'.
    """
    serializer_class = CustomTokenObtainPairSerializer

class UserProfileView(APIView):
    """
    Returns the profile data based on the authenticated user's role.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user

        if user.role == 'STUDENT':
            try:
                profile = user.student_profile
                serializer = StudentProfileSerializer(profile)
                return Response(serializer.data)
            except StudentProfile.DoesNotExist:
                return Response({"error": "Student profile not found."}, status=404)

        elif user.role in ['ADMIN', 'SUPERADMIN']:
            try:
                profile = user.admin_profile
                serializer = AdminProfileSerializer(profile)
                return Response(serializer.data)
            except AdminProfile.DoesNotExist:
                return Response({"error": "Admin profile not found."}, status=404)

        return Response({"error": "Invalid role configuration."}, status=400)