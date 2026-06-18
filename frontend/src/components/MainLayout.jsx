import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import authService from '../services/auth';

export default function MainLayout() {
  const user = authService.getCurrentUser();

  // Route Guard: Redirect to login if no valid session
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="layout-root">
      <style>{`
        .layout-root {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background-color: #f8fafc;
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
        }

        .content-container {
          display: flex;
          flex: 1;
          /* Ensures the main area doesn't push the footer/bottom out of view */
          height: calc(100vh - 64px);
          overflow: hidden;
        }

        .main-workspace {
          margin-left: 260px;
          padding: 2rem;
          overflow-y: auto;
          position: relative;
          display: flex;
          flex-direction: column;
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f8fafc;
        }

        /* Workspace scrollbar styling */
        .main-workspace::-webkit-scrollbar {
          width: 6px;
        }

        .main-workspace::-webkit-scrollbar-track {
          background: #f8fafc;
        }

        .main-workspace::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 10px;
        }

        /* Animation for page transitions */
        .page-transition-wrapper {
          animation: pageFadeIn 0.4s ease-out;
          flex: 1;
        }

        @keyframes pageFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .main-workspace {
            padding: 1rem;
          }
        }
      `}</style>

      {/* Top Navigation Bar */}
      <Navbar user={user} />

      <div className="content-container">
        {/* Sidebar with Role-based Logic */}
        <Sidebar role={user.role} />

        {/* Dynamic Content Area */}
        <main className="main-workspace">
          <div className="page-transition-wrapper">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}