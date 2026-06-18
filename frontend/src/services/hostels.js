import api from './api';

export const hostelService = {
  // ==========================================
  // ADMIN ENDPOINTS
  // ==========================================

  getDashboardStats: async () => {
    const response = await api.get('/applications/dashboard/stats/');
    return response.data;
  },

  // Added to support AdminApplications.jsx table
  getAllApplications: async () => {
    // The ApplicationViewSet handles standard GET requests to list all
    const response = await api.get('/applications/submit/');
    return response.data;
  },

  // Smart wrapper added to support Approve/Reject actions in Admin UI
  updateApplicationStatus: async (applicationId, status) => {
    if (status === 'ALLOCATED') {
      // If approving, trigger the algorithmic Allocation Engine backend action
      const response = await api.post(`/applications/submit/${applicationId}/process/`);
      return response.data;
    } else {
      // Standard REST update for REJECTED or PENDING
      const response = await api.patch(`/applications/submit/${applicationId}/`, {
        application_status: status // Matches the backend model field
      });
      return response.data;
    }
  },

  processAllocation: async (applicationId) => {
    // Triggers the Allocation Engine for a specific application explicitly
    const response = await api.post(`/applications/submit/${applicationId}/process/`);
    return response.data;
  },

  createRoom: async (hostelId, roomNumber, bedCapacity) => {
    const response = await api.post('/hostels/rooms/', {
      hostel: hostelId,
      room_number: roomNumber,
      bed_capacity: bedCapacity
    });
    return response.data;
  },

  // ==========================================
  // STUDENT ENDPOINTS
  // ==========================================

  submitApplication: async (applicationData) => {
    // applicationData = { program, level, special_needs }
    const response = await api.post('/applications/submit/', applicationData);
    return response.data;
  },

  // ==========================================
  // NOTIFICATIONS ENDPOINTS
  // ==========================================

  getNotifications: async () => {
    const response = await api.get('/notifications/');
    return response.data;
  },

  markNotificationRead: async (notificationId) => {
    const response = await api.patch(`/notifications/${notificationId}/mark_read/`);
    return response.data;
  },

  markAllNotificationsRead: async () => {
    const response = await api.patch('/notifications/mark_all_read/');
    return response.data;
  }
};

export default hostelService;