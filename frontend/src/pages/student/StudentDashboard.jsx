import React, { useState, useEffect } from 'react';
import {
  User,
  FileText,
  Bell,
  ShieldCheck,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Check,
  ChevronRight,
  Activity,
  GraduationCap
} from 'lucide-react';
import hostelService from '../../services/hostels';
import authService from '../../services/auth';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('profile');
  const [program, setProgram] = useState('');
  const [level, setLevel] = useState(100);
  const [specialNeeds, setSpecialNeeds] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const user = authService.getCurrentUser();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await hostelService.getNotifications();
      setNotifications(data);
    } catch (error) {
      console.error("Communication error", error);
    }
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await hostelService.submitApplication({
        program,
        level: parseInt(level),
        special_needs: specialNeeds
      });
      setStatus({
        type: 'success',
        message: 'Application successfully registered in the allocation queue.'
      });
      setProgram('');
      fetchNotifications();
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.detail || 'Application rejected. Duplicate entry detected.'
      });
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id) => {
    try {
      await hostelService.markNotificationRead(id);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) { console.error(err); }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="dashboard-container">
      <style>{`
        :root {
          --aksu-blue: #2563eb;
          --aksu-blue-dark: #1d4ed8;
          --aksu-navy: #0f172a;
          --aksu-gold: #f59e0b;
          --bg-main: #f8fafc;
          --text-dark: #0f172a;
          --text-muted: #64748b;
          --white: #ffffff;
          --border: #e2e8f0;
          --success: #10b981;
          --error: #ef4444;
          --shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .dashboard-container {
          max-width: 1100px;
          margin: 0 auto;
          font-family: system-ui, -apple-system, sans-serif;
          color: var(--text-dark);
          animation: slideUp 0.4s ease-out;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Header section */
        .dashboard-header {
          margin-bottom: 2rem;
          padding: 0 0 1rem;
        }

        .header-content h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin: 0;
          color: var(--aksu-navy);
          letter-spacing: -0.02em;
        }

        .header-content p {
          color: var(--text-muted);
          margin: 0.5rem 0 0 0;
          font-size: 1.05rem;
        }

        /* Navigation Tabs */
        .tabs-nav {
          display: flex;
          gap: 0.5rem;
          border-bottom: 2px solid var(--border);
          margin-bottom: 2.5rem;
        }

        .tab-btn {
          padding: 1rem 1.5rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 3px solid transparent;
          margin-bottom: -2px;
          transition: all 0.2s ease;
        }

        .tab-btn:hover {
          color: var(--aksu-blue);
        }

        .tab-btn.active {
          color: var(--aksu-blue);
          border-bottom-color: var(--aksu-blue);
        }

        .badge-count {
          background: var(--error);
          color: white;
          font-size: 0.7rem;
          padding: 2px 6px;
          border-radius: 999px;
          margin-left: 4px;
        }

        /* Workspace Area */
        .content-workspace {
          background: var(--white);
          border-radius: 16px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          overflow: hidden;
          min-height: 500px;
        }

        .fade-in {
          animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Profile Layout */
        .profile-banner {
          height: 160px;
          background: linear-gradient(135deg, var(--aksu-navy) 0%, #1e3a8a 100%);
          position: relative;
        }

        .profile-banner::after {
          content: '';
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          background: radial-gradient(circle at top right, rgba(245, 158, 11, 0.15), transparent 40%);
        }

        .profile-content {
          padding: 0 3rem 3rem 3rem;
          margin-top: -60px;
          position: relative;
          z-index: 2;
        }

        .avatar-frame {
          width: 120px;
          height: 120px;
          background: var(--white);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 6px solid var(--white);
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          color: var(--aksu-blue);
        }

        .user-intro {
          margin-top: 1.5rem;
        }

        .user-intro h2 {
          font-size: 2rem;
          margin: 0;
          color: var(--aksu-navy);
          text-transform: capitalize;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #ecfdf5;
          color: #059669;
          padding: 0.35rem 0.85rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          margin-top: 0.75rem;
          border: 1px solid #a7f3d0;
        }

        .data-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
          border-top: 1px solid var(--border);
          padding-top: 2rem;
        }

        .data-card {
          padding: 1.25rem;
          background: var(--bg-main);
          border-radius: 12px;
          border: 1px solid var(--border);
        }

        .card-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          letter-spacing: 0.05em;
        }

        .card-value {
          font-weight: 600;
          font-size: 1.15rem;
          color: var(--text-dark);
        }

        /* Form Layout */
        .form-container {
          padding: 3rem;
          max-width: 650px;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border);
        }

        .form-icon {
          background: #eff6ff;
          color: var(--aksu-blue);
          padding: 0.75rem;
          border-radius: 12px;
        }

        .form-group {
          margin-bottom: 1.75rem;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
          color: var(--aksu-navy);
        }

        .form-control {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 1rem;
          box-sizing: border-box;
          background: var(--bg-main);
          transition: all 0.2s;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--aksu-blue);
          background: var(--white);
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }

        .btn-submit {
          width: 100%;
          padding: 1rem;
          background: var(--aksu-blue);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: background 0.2s;
          margin-top: 2rem;
        }

        .btn-submit:hover:not(:disabled) {
          background: var(--aksu-blue-dark);
        }

        .btn-submit:disabled {
          background: #93c5fd;
          cursor: not-allowed;
        }

        /* Notifications */
        .notification-list {
          display: flex;
          flex-direction: column;
        }

        .notif-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1.5rem 2.5rem;
          border-bottom: 1px solid var(--border);
          transition: background 0.2s;
        }

        .notif-item:hover {
          background: var(--bg-main);
        }

        .notif-item.unread {
          background: #eff6ff;
          border-left: 4px solid var(--aksu-blue);
        }

        .notif-info h4 {
          margin: 0 0 0.4rem 0;
          font-size: 1.05rem;
          color: var(--aksu-navy);
        }

        .notif-info p {
          margin: 0;
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .btn-check {
          background: var(--white);
          border: 1px solid #cbd5e1;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-muted);
          transition: all 0.2s;
          flex-shrink: 0;
          margin-left: 1rem;
        }

        .btn-check:hover {
          background: var(--success);
          color: white;
          border-color: var(--success);
        }

        .alert {
          padding: 1rem 1.25rem;
          border-radius: 8px;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
        }

        .alert-success { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
        .alert-error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }

        .empty-view {
          padding: 6rem 2rem;
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>

      <header className="dashboard-header">
        <div className="header-content">
          <h1>Student Portal</h1>
          <p>Official Academic Accommodation Management System</p>
        </div>
      </header>

      <nav className="tabs-nav">
        <button
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={18} /> Digital ID
        </button>
        <button
          className={`tab-btn ${activeTab === 'apply' ? 'active' : ''}`}
          onClick={() => setActiveTab('apply')}
        >
          <FileText size={18} /> Housing Request
        </button>
        <button
          className={`tab-btn ${activeTab === 'inbox' ? 'active' : ''}`}
          onClick={() => setActiveTab('inbox')}
        >
          <Bell size={18} />
          Official Comms
          {unreadCount > 0 && <span className="badge-count">{unreadCount}</span>}
        </button>
      </nav>

      <main className="content-workspace">
        {activeTab === 'profile' && (
          <div className="fade-in">
            <div className="profile-banner"></div>
            <div className="profile-content">
              <div className="avatar-frame">
                <User size={56} strokeWidth={1.5} />
              </div>
              <div className="user-intro">
                <h2>{user?.username}</h2>
                <div className="status-pill">
                  <CheckCircle2 size={16} /> Fully Verified Account
                </div>
              </div>

              <div className="data-grid">
                <div className="data-card">
                  <span className="card-label"><ShieldCheck size={14} /> Authorization Level</span>
                  <div className="card-value">{user?.role || 'STUDENT'}</div>
                </div>
                <div className="data-card">
                  <span className="card-label"><Mail size={14} /> Matriculation / ID</span>
                  <div className="card-value" style={{fontFamily: 'monospace'}}>{user?.user_id || 'Pending'}</div>
                </div>
                <div className="data-card">
                  <span className="card-label"><Activity size={14} /> Clearance Status</span>
                  <div className="card-value">Cleared for Allocation</div>
                </div>
                <div className="data-card">
                  <span className="card-label"><Clock size={14} /> Academic Session</span>
                  <div className="card-value">2025/2026</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'apply' && (
          <div className="form-container fade-in">
            <div className="form-header">
              <div className="form-icon">
                <GraduationCap size={28} />
              </div>
              <div>
                <h2 style={{marginTop: 0, marginBottom: '0.25rem', fontSize: '1.5rem', color: 'var(--aksu-navy)'}}>Official Placement Request</h2>
                <p style={{margin: 0, color: 'var(--text-muted)'}}>Complete this form to enter the automated allocation pool.</p>
              </div>
            </div>

            {status.message && (
              <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                {status.message}
              </div>
            )}

            <form onSubmit={handleApplicationSubmit}>
              <div className="form-group">
                <label>Program of Study</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. B.Sc Computer Science"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Current Academic Level</label>
                <select
                  className="form-control"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option value={100}>100 Level</option>
                  <option value={200}>200 Level</option>
                  <option value={300}>300 Level</option>
                  <option value={400}>400 Level (Final Year)</option>
                  <option value={500}>500 Level</option>
                </select>
              </div>

              <div className="form-group" style={{background: '#f8fafc', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '1.5rem'}}>
                <label style={{display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', margin: 0}}>
                  <input
                    type="checkbox"
                    checked={specialNeeds}
                    onChange={(e) => setSpecialNeeds(e.target.checked)}
                    style={{width: '20px', height: '20px', accentColor: 'var(--aksu-blue)'}}
                  />
                  <span style={{fontWeight: 500}}>I require special disability or medical placement considerations</span>
                </label>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Transmitting Data securely...' : 'Submit Official Request'} <ChevronRight size={18} />
              </button>
            </form>
          </div>
        )}

        {activeTab === 'inbox' && (
          <div className="notification-list fade-in">
            {notifications.length === 0 ? (
              <div className="empty-view">
                <Bell size={64} strokeWidth={1} style={{opacity: 0.2, marginBottom: '1.5rem', color: 'var(--aksu-navy)'}} />
                <h3 style={{color: 'var(--aksu-navy)', margin: '0 0 0.5rem 0'}}>No Official Communications</h3>
                <p>System alerts and placement updates will appear here.</p>
              </div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className={`notif-item ${!n.is_read ? 'unread' : ''}`}>
                  <div className="notif-info">
                    <h4>{n.title}</h4>
                    <p>{n.message}</p>
                  </div>
                  {!n.is_read && (
                    <button className="btn-check" onClick={() => markRead(n.id)} title="Acknowledge Receipt">
                      <Check size={18} />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}