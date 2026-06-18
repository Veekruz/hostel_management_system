import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Bed,
  ClipboardList,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  LogOut,
  Activity,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import hostelService from '../../services/hostels';
import authService from '../../services/auth';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await hostelService.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Critical System Error:", err);
        setError("Database synchronization failed. Please verify API connection.");
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Initializing System Analytics...</p>
        <style>{`
          .loading-state { height: 70vh; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #64748b; }
          .spinner { width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #4f46e5; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem; }
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="error-container">
        <ShieldAlert size={48} color="#ef4444" />
        <h3>System Access Error</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">Retry Connection</button>
        <style>{`
          .error-container { padding: 4rem; text-align: center; background: #fef2f2; border-radius: 16px; border: 1px solid #fee2e2; }
          .retry-btn { margin-top: 1rem; padding: 0.6rem 1.5rem; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
        `}</style>
      </div>
    );
  }

  const occupancyRate = stats.infrastructure.occupancy_rate_percent;

  return (
    <div className="admin-container">
      <style>{`
        .admin-container {
          max-width: 1200px;
          margin: 0 auto;
          font-family: 'Inter', system-ui, sans-serif;
          animation: dashboardFadeIn 0.5s ease-out;
        }

        @keyframes dashboardFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 2px solid #e2e8f0;
        }

        .header-title h2 { font-size: 1.85rem; font-weight: 800; margin: 0; color: #0f172a; letter-spacing: -0.02em; }
        .header-title p { color: #64748b; margin: 0.25rem 0 0 0; font-size: 0.95rem; }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.2rem;
          background: #fee2e2;
          color: #dc2626;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .logout-btn:hover { background: #fecaca; transform: scale(1.02); }

        .section-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 2.5rem 0 1.25rem 0;
          font-size: 0.85rem;
          font-weight: 800;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .metric-card {
          background: #ffffff;
          padding: 1.5rem;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .metric-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05); }

        .metric-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
        .icon-box { padding: 0.75rem; border-radius: 12px; display: flex; align-items: center; justify-content: center; }

        .metric-label { font-size: 0.9rem; font-weight: 600; color: #64748b; }
        .metric-value { font-size: 2.5rem; font-weight: 800; color: #0f172a; line-height: 1; margin: 0.5rem 0; }

        .progress-track { height: 10px; background: #f1f5f9; border-radius: 5px; margin-top: 1.5rem; overflow: hidden; }
        .progress-fill { height: 100%; transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1); }

        .intelligence-callout {
          margin-top: 3rem;
          padding: 1.5rem;
          background: #f8fafc;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          display: flex;
          gap: 1.25rem;
          align-items: center;
        }
      `}</style>

      <header className="admin-header">
        <div className="header-title">
          <h2>Admin Control Center</h2>
          <p>Global oversight of hostel infrastructure and student applications</p>
        </div>
        <button onClick={authService.logout} className="logout-btn">
          <LogOut size={18} /> Exit System
        </button>
      </header>

      {/* Lifecycle Section */}
      <div className="section-label">
        <ClipboardList size={16} /> Application Lifecycle Summary
      </div>

      <div className="stats-grid">
        <div className="metric-card">
          <div className="metric-top">
            <span className="metric-label">Total Pipeline</span>
            <div className="icon-box" style={{ background: '#eff6ff', color: '#2563eb' }}><Activity size={20} /></div>
          </div>
          <div className="metric-value">{stats.applications.total}</div>
          <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ArrowUpRight size={14} /> +12% growth this session
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-top">
            <span className="metric-label">Pending Review</span>
            <div className="icon-box" style={{ background: '#fffbeb', color: '#d97706' }}><Clock size={20} /></div>
          </div>
          <div className="metric-value" style={{ color: '#d97706' }}>{stats.applications.pending}</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>Awaiting administrative action</div>
        </div>

        <div className="metric-card">
          <div className="metric-top">
            <span className="metric-label">Successfully Allocated</span>
            <div className="icon-box" style={{ background: '#ecfdf5', color: '#059669' }}><CheckCircle size={20} /></div>
          </div>
          <div className="metric-value" style={{ color: '#059669' }}>{stats.applications.allocated}</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>Beds assigned to verified students</div>
        </div>
      </div>

      {/* Infrastructure Section */}
      <div className="section-label">
        <Bed size={16} /> Infrastructure Utilization
      </div>

      <div className="stats-grid">
        <div className="metric-card">
          <div className="metric-top">
            <span className="metric-label">Bed Capacity</span>
            <div className="icon-box" style={{ background: '#f8fafc', color: '#475569' }}><Users size={20} /></div>
          </div>
          <div className="metric-value">
            {stats.infrastructure.occupied_beds}
            <span style={{ fontSize: '1.25rem', color: '#94a3b8', fontWeight: 400 }}> / {stats.infrastructure.total_beds}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0.5rem 0 0 0' }}>Current units in use across all blocks</p>
        </div>

        <div className="metric-card" style={{ gridColumn: 'span 2' }}>
          <div className="metric-top">
            <span className="metric-label">Real-time Occupancy Density</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4f46e5' }}>{occupancyRate}%</div>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${occupancyRate}%`,
                background: occupancyRate > 90 ? '#ef4444' : occupancyRate > 75 ? '#f59e0b' : '#4f46e5'
              }}
            ></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8' }}>
            <span>0% (Empty)</span>
            <span>75% (Target)</span>
            <span>100% (Critical)</span>
          </div>
        </div>
      </div>

      {/* Insight Footer */}
      <div className="intelligence-callout">
        <div style={{ padding: '1rem', background: '#ffffff', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <LayoutDashboard size={24} color="#4f46e5" />
        </div>
        <div>
          <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800 }}>System Intelligence Insight</h4>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Operational capacity is currently <strong>{occupancyRate > 85 ? 'High' : 'Stable'}</strong>.
            {occupancyRate > 85
              ? " Infrastructure is nearing limit. Consider pausing new applications."
              : " System metrics indicate healthy availability for remaining requests."}
          </p>
        </div>
      </div>
    </div>
  );
}