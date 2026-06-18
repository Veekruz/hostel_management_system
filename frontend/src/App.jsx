import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Pages
import Login from './pages/auth/Login';
import StudentDashboard from './pages/student/StudentDashboard';
// import StudentProfile from './pages/student/StudentProfile';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminApplications from './pages/admin/AdminApplications'; // <-- New Import

// Import our new Layout
import MainLayout from './components/MainLayout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes wrapped in MainLayout */}
        <Route element={<MainLayout />}>

          {/* Student Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          {/* <Route path="/student/profile" element={<StudentProfile />} /> */}

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/applications" element={<AdminApplications />} /> {/* <-- Wire it up here */}

          {/* Fallback for missing internal pages */}
          <Route path="/admin/capacity" element={<div className="p-10 text-slate-400">Capacity Analytics Module Coming Soon</div>} />
          <Route path="/admin/settings" element={<div className="p-10 text-slate-400">System Settings Module Coming Soon</div>} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}