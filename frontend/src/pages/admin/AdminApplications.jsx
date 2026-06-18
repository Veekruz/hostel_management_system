import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  AlertCircle,
  MoreVertical,
  Check,
  X,
  RefreshCw,
  GraduationCap
} from 'lucide-react';
import hostelService from '../../services/hostels';

export default function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actioningId, setActioningId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError(null);
      // Fetches all applications using the method defined in our hostelService Canvas
      const data = await hostelService.getAllApplications();
      setApplications(data);
    } catch (err) {
      setError("Failed to synchronize application records. Please verify server connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    setActioningId(id);
    try {
      // Calls the smart wrapper in hostelService to handle process vs patch
      await hostelService.updateApplicationStatus(id, newStatus);

      // Optimistic UI update: use application_status to match Django backend
      setApplications(prev => prev.map(app =>
        app.id === id ? { ...app, application_status: newStatus } : app
      ));
    } catch (err) {
      alert(err?.response?.data?.error || "System failed to update application status. Please try again.");
    } finally {
      setActioningId(null);
    }
  };

  const filteredApps = applications.filter(app => {
    // Map to application_status to align with Django model, with fallback
    const currentStatus = app.application_status || app.status || 'PENDING';
    const matchesFilter = filter === 'ALL' || currentStatus === filter;

    // Safely check search terms
    const studentId = app.student_id || app.student || '';
    const matchesSearch =
      (String(studentId).toLowerCase().includes(searchTerm.toLowerCase())) ||
      (app.program && app.program.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
        <RefreshCw size={40} className="spin-animation" style={{ marginBottom: '1rem', color: '#2563eb' }} />
        <h3 style={{ margin: 0, color: '#0f172a' }}>Synchronizing Global Records...</h3>
        <p style={{ margin: '0.5rem 0 0 0' }}>Retrieving the latest student allocation data.</p>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } } .spin-animation { animation: spin 1.5s linear infinite; }`}</style>
      </div>
    );
  }

  return (
    <div className="apps-container">
      <style>{`
        :root {
          --aksu-blue: #2563eb;
          --aksu-navy: #0f172a;
          --aksu-gold: #f59e0b;
          --bg-main: #f8fafc;
          --text-dark: #0f172a;
          --text-muted: #64748b;
          --border: #e2e8f0;
        }

        .apps-container {
          animation: slideUp 0.4s ease-out;
          font-family: system-ui, -apple-system, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Header */
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }

        .header-text h2 {
          font-size: 2rem;
          font-weight: 800;
          color: var(--aksu-navy);
          margin: 0;
          letter-spacing: -0.02em;
        }

        .header-text p {
          color: var(--text-muted);
          margin: 0.5rem 0 0 0;
          font-size: 1.05rem;
        }

        .record-badge {
          background: #eff6ff;
          padding: 0.75rem 1.25rem;
          border-radius: 12px;
          border: 1px solid #bfdbfe;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--aksu-blue);
        }

        .record-badge span {
          font-weight: 700;
          color: var(--aksu-navy);
          font-size: 0.95rem;
        }

        /* Toolbar */
        .toolbar {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .search-wrapper {
          position: relative;
          flex: 1;
          min-width: 300px;
        }

        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-input {
          width: 100%;
          padding: 0.875rem 1rem 0.875rem 3rem;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: white;
          font-size: 1rem;
          transition: all 0.2s;
          box-sizing: border-box;
          color: var(--aksu-navy);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--aksu-blue);
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }

        .filter-group {
          display: flex;
          background: #f1f5f9;
          padding: 0.35rem;
          border-radius: 12px;
          border: 1px solid var(--border);
        }

        .filter-btn {
          padding: 0.6rem 1.25rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-muted);
          border-radius: 8px;
          transition: all 0.2s;
        }

        .filter-btn:hover {
          color: var(--aksu-navy);
        }

        .filter-btn.active {
          background: white;
          color: var(--aksu-blue);
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        /* Table Design */
        .table-card {
          background: white;
          border-radius: 16px;
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          text-align: left;
          padding: 1.25rem 1.5rem;
          background: #f8fafc;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 700;
          border-bottom: 2px solid var(--border);
        }

        td {
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.95rem;
          vertical-align: middle;
        }

        tr:last-child td {
          border-bottom: none;
        }

        tr:hover td {
          background-color: #f8fafc;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar-mini {
          width: 40px;
          height: 40px;
          background: #eff6ff;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--aksu-blue);
          flex-shrink: 0;
        }

        /* Status Pills */
        .status-pill {
          padding: 0.35rem 0.85rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .status-PENDING { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }
        .status-ALLOCATED { background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; }
        .status-REJECTED { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }

        /* Actions */
        .action-btns {
          display: flex;
          gap: 0.5rem;
          justify-content: flex-end;
        }

        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: var(--text-muted);
        }

        .btn-approve:hover:not(:disabled) {
          background: #ecfdf5;
          color: #059669;
          border-color: #059669;
        }

        .btn-reject:hover:not(:disabled) {
          background: #fef2f2;
          color: #dc2626;
          border-color: #dc2626;
        }

        .btn-icon:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: #f1f5f9;
        }

        .actioning-spinner {
          animation: spin 1s linear infinite;
        }
      `}</style>

      <header className="page-header">
        <div className="header-text">
          <h2>Application Pipeline</h2>
          <p>Review and process student housing requests for the current academic cycle.</p>
        </div>
        <div className="record-badge">
          <ClipboardList size={24} />
          <span>{applications.length} Total Records</span>
        </div>
      </header>

      {error && (
        <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #fecaca' }}>
          <AlertCircle size={20} />
          <strong>System Error:</strong> {error}
        </div>
      )}

      <div className="toolbar">
        <div className="search-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by Student ID or Program..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          {['ALL', 'PENDING', 'ALLOCATED', 'REJECTED'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Student Identity</th>
              <th>Academic Profile</th>
              <th>Placement Needs</th>
              <th>Current Status</th>
              <th style={{ textAlign: 'right' }}>Administrative Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApps.length > 0 ? filteredApps.map(app => {
              // Read application_status dynamically with fallback
              const currentStatus = app.application_status || app.status || 'PENDING';

              return (
                <tr key={app.id}>
                  <td>
                    <div className="student-cell">
                      <div className="avatar-mini"><User size={20} strokeWidth={2.5} /></div>
                      <div>
                        <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem' }}>
                          {app.student_id || app.student || 'Awaiting ID'}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.15rem' }}>
                          Filed: {new Date(app.created_at || Date.now()).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: '#1e293b' }}>
                      {app.program ? (app.program.length > 25 ? app.program.substring(0, 25) + '...' : app.program) : 'N/A'}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.2rem' }}>
                      <GraduationCap size={14} /> Level {app.level || '100'}
                    </div>
                  </td>
                  <td>
                    {app.special_needs ? (
                      <span style={{ color: '#dc2626', fontWeight: 700, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px', background: '#fef2f2', padding: '0.25rem 0.5rem', borderRadius: '6px', width: 'fit-content' }}>
                        <AlertCircle size={14} /> Priority Medical
                      </span>
                    ) : (
                      <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500 }}>Standard Placement</span>
                    )}
                  </td>
                  <td>
                    <span className={`status-pill status-${currentStatus}`}>
                      {currentStatus === 'PENDING' && <Clock size={14} />}
                      {currentStatus === 'ALLOCATED' && <CheckCircle2 size={14} />}
                      {currentStatus === 'REJECTED' && <XCircle size={14} />}
                      {currentStatus}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-btns">
                      {currentStatus === 'PENDING' ? (
                        <>
                          <button
                            className="btn-icon btn-approve"
                            title="Approve Allocation"
                            disabled={actioningId === app.id}
                            onClick={() => handleStatusUpdate(app.id, 'ALLOCATED')}
                          >
                            {actioningId === app.id ? <RefreshCw size={18} className="actioning-spinner" /> : <Check size={18} />}
                          </button>
                          <button
                            className="btn-icon btn-reject"
                            title="Reject Request"
                            disabled={actioningId === app.id}
                            onClick={() => handleStatusUpdate(app.id, 'REJECTED')}
                          >
                            {actioningId === app.id ? <RefreshCw size={18} className="actioning-spinner" /> : <X size={18} />}
                          </button>
                        </>
                      ) : (
                        <button className="btn-icon" title="View Historical Audit Log">
                          <MoreVertical size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '5rem 2rem', color: '#64748b' }}>
                  <ClipboardList size={48} style={{ opacity: 0.2, margin: '0 auto 1rem auto', display: 'block' }} />
                  <h3 style={{ margin: '0 0 0.5rem 0', color: '#0f172a' }}>No Records Found</h3>
                  <p style={{ margin: 0 }}>No application records match your current search and filter criteria.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}