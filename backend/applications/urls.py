from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ApplicationViewSet, AdminDashboardStatsView

# We use a DefaultRouter for ViewSets to automatically generate
# standard CRUD endpoints (GET, POST, etc.)
router = DefaultRouter()

# Registering 'submit' creates:
# GET /api/applications/submit/ -> list()
# POST /api/applications/submit/ -> create()
# POST /api/applications/submit/{id}/process/ -> process() (the custom action)
router.register(r'submit', ApplicationViewSet, basename='application')

urlpatterns = [
    # Admin Dashboard Stats (Explicit Class-based View)
    path('dashboard/stats/', AdminDashboardStatsView.as_view(), name='dashboard-stats'),

    # Application ViewSet endpoints (Registered via the router)
    path('', include(router.urls)),
]