import React from 'react';
import { NavLink, BrowserRouter, useInRouterContext } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  ClipboardList,
  Settings,
  Home,
  FileText,
  HelpCircle,
  Building
} from 'lucide-react';

function SidebarContent({ role }) {
  const isAdmin = role === 'ADMIN' || role === 'SUPERADMIN';

  // Streamlined navigation logic mapped to user roles
  const navItems = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'Applications', path: '/admin/applications', icon: ClipboardList },
      { name: 'Hostels & Rooms', path: '/admin/hostels', icon: Building },
    ],
    student: [
      { name: 'Dashboard', path: '/student/dashboard', icon: Home },
    ]
  };

  const activeLinks = isAdmin ? navItems.admin : navItems.student;

  return (
    <aside className="sidebar-root">
      <style>{`
        :root {
          --sidebar-blue: #2563eb;
          --sidebar-navy: #0f172a;
          --sidebar-hover: #f8fafc;
          --sidebar-active-bg: #eff6ff;
          --sidebar-text: #475569;
          --sidebar-text-active: #1d4ed8;
          --sidebar-border: #e2e8f0;
        }

        .sidebar-root {
          width: 260px;
          background-color: #ffffff;
          border-right: 1px solid var(--sidebar-border);
          display: flex;
          flex-direction: column;
          height: calc(100vh - 64px);
          position: fixed;
          font-family: system-ui, -apple-system, sans-serif;
          z-index: 40;
          transition: width 0.3s ease;
        }

        /* Branding Header */
        .sidebar-brand {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid var(--sidebar-border);
        }

        .brand-icon {
          color: var(--sidebar-blue);
        }

        /* Nav Section */
        .nav-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .nav-section-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin: 1rem 0 0.5rem 0.5rem;
        }

        .nav-section-title:first-child {
          margin-top: 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          color: var(--sidebar-text);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .nav-item:hover {
          background-color: var(--sidebar-hover);
          color: var(--sidebar-navy);
        }

        .nav-item.active {
          background-color: var(--sidebar-active-bg);
          color: var(--sidebar-text-active);
          font-weight: 600;
        }

        .nav-item svg {
          flex-shrink: 0;
          color: inherit;
          opacity: 0.7;
        }

        .nav-item.active svg {
          opacity: 1;
        }

        /* Footer */
        .sidebar-footer {
          padding: 1.25rem 1.5rem;
          border-top: 1px solid var(--sidebar-border);
          font-size: 0.8rem;
          color: #94a3b8;
          text-align: center;
        }

        @media (max-width: 1024px) {
          .sidebar-root { width: 72px; }
          .brand-text, .nav-section-title, .item-text, .sidebar-footer { display: none; }
          .nav-item { justify-content: center; padding: 0.75rem; }
          .sidebar-brand { justify-content: center; padding: 1.25rem 0; }
        }
      `}</style>

      {/* Navigation */}
      <nav className="nav-scroll">
        <div className="nav-section-title">Main Menu</div>
        {activeLinks.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
              title={link.name}
            >
              <Icon size={20} />
              <span className="item-text">{link.name}</span>
            </NavLink>
          );
        })}

        <NavLink to="/help" className="nav-item" title="Help Center">
          <HelpCircle size={20} />
          <span className="item-text">Help Center</span>
        </NavLink>
      </nav>

      {/* Simple Footer */}
      <div className="sidebar-footer">
        &copy; {new Date().getFullYear()} SBS
      </div>
    </aside>
  );
}

export default function Sidebar(props) {
  // Gracefully handles standalone preview rendering versus full-app usage
  const hasRouter = useInRouterContext();

  if (!hasRouter) {
    return (
      <BrowserRouter>
        <SidebarContent {...props} />
      </BrowserRouter>
    );
  }

  return <SidebarContent {...props} />;
}