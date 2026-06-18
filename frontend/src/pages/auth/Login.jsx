import React, { useState } from 'react';
import { useNavigate, BrowserRouter, useInRouterContext } from 'react-router-dom';
import { GraduationCap, User, Lock, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';

// ============================================================================
// ACTION REQUIRED: UNCOMMENT THE LINE BELOW IN YOUR LOCAL PROJECT
import authService from '../../services/auth';
// ============================================================================

// Fallback to prevent compilation errors in the preview environment,
// and to explicitly notify you if the real service is disconnected.
const fallbackAuthService = {
  login: async () => {
    throw {
      response: {
        status: 400,
        data: {
          detail: "LOCAL SETUP REQUIRED: Please uncomment the 'import authService...' line at the top of this file to connect to your real Django backend."
        }
      }
    };
  }
};

// Automatically use your real authService if uncommented, otherwise use the fallback
const activeAuthService = typeof authService !== 'undefined' ? authService : fallbackAuthService;


function LoginContent() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Calls your actual Django backend (if the import above is uncommented)
      const decodedToken = await activeAuthService.login(username, password);

      if (decodedToken?.role === 'ADMIN' || decodedToken?.role === 'SUPERADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }

    } catch (err) {
      if (err.response) {
        const status = err.response.status;
        // Django DRF often sends auth errors in `detail` or `non_field_errors`
        const detail = err.response.data?.detail || err.response.data?.non_field_errors?.[0];

        if (status === 401) {
          setError(detail || 'Incorrect password or invalid credentials. Please try again.');
        } else if (status === 404) {
          setError('Account does not exist. Please verify your Matriculation / Username.');
        } else {
          setError(detail || 'An error occurred during authentication. Please try again.');
        }
      } else {
        setError('Cannot connect to the server. Is Django running?');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pageContainer">
      <style>{`
        .pageContainer {
          display: flex;
          min-height: 100vh;
          font-family: system-ui, -apple-system, sans-serif;
          background-color: #f8fafc;
        }

        /* Left Side: Academic Branding */
        .brandPanel {
          display: none;
          flex: 1;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: white;
          position: relative;
          overflow: hidden;
        }

        @media (min-width: 900px) {
          .brandPanel {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 4rem;
          }
        }

        .brandContent {
          position: relative;
          z-index: 2;
          max-width: 480px;
        }

        .brandIcon {
          color: #f59e0b;
          margin-bottom: 1.5rem;
        }

        .brandTitle {
          font-size: 3rem;
          font-weight: 800;
          margin: 0 0 1rem 0;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .brandSubtitle {
          font-size: 1.1rem;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0;
        }

        /* Decorative Background Elements */
        .decorativeCircle {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(37,99,235,0.1) 0%, rgba(15,23,42,0) 70%);
          top: -100px;
          right: -100px;
          border-radius: 50%;
        }

        /* Right Side: Form Panel */
        .formPanel {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .formWrapper {
          width: 100%;
          max-width: 400px;
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
        }

        .mobileHeader {
          text-align: center;
          margin-bottom: 2rem;
        }

        .mobileIcon {
          color: #2563eb;
          margin-bottom: 1rem;
          display: block;
          margin: 0 auto 1rem auto;
        }

        @media (min-width: 900px) {
          .mobileIcon { display: none; }
        }

        .formTitle {
          font-size: 1.75rem;
          color: #0f172a;
          margin: 0 0 0.5rem 0;
          font-weight: 700;
        }

        .formSubtitle {
          color: #64748b;
          margin: 0 0 2rem 0;
          font-size: 0.95rem;
        }

        .errorBox {
          background-color: #fef2f2;
          color: #b91c1c;
          padding: 0.875rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid #fecaca;
        }

        .formGroup {
          margin-bottom: 1.5rem;
        }

        .label {
          display: block;
          margin-bottom: 0.5rem;
          color: #334155;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .inputWrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .inputIcon {
          position: absolute;
          left: 1rem;
          color: #94a3b8;
        }

        .input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 3rem;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 1rem;
          color: #0f172a;
          transition: all 0.2s ease;
          box-sizing: border-box;
          background-color: #f8fafc;
        }

        .input:focus {
          outline: none;
          border-color: #2563eb;
          background-color: #ffffff;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }

        .button {
          width: 100%;
          padding: 0.875rem;
          background-color: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
          margin-top: 1rem;
        }

        .button:hover:not(:disabled) {
          background-color: #1d4ed8;
          transform: translateY(-1px);
        }

        .button:disabled {
          background-color: #93c5fd;
          cursor: not-allowed;
        }

        .helpText {
          text-align: center;
          margin-top: 2rem;
          font-size: 0.85rem;
          color: #64748b;
        }

        .helpLink {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }

        .helpLink:hover {
          text-decoration: underline;
        }
      `}</style>

      {/* Left Side: Academic Branding */}
      <div className="brandPanel">
        <div className="decorativeCircle"></div>
        <div className="brandContent">
          <GraduationCap size={56} className="brandIcon" />
          <h1 className="brandTitle">Soteria Business School Housing</h1>
          <p className="brandSubtitle">
            Welcome to the official Soteria Business School automated hostel allocation portal. Secure your campus accommodation seamlessly.
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="formPanel">
        <div className="formWrapper">
          <div className="mobileHeader">
            <GraduationCap size={40} className="mobileIcon" />
            <h2 className="formTitle">Student Portal</h2>
            <p className="formSubtitle">Sign in to manage your allocation</p>
          </div>

          {error && (
            <div className="errorBox">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="formGroup">
              <label className="label" htmlFor="username">Matriculation / Username</label>
              <div className="inputWrapper">
                <User size={18} className="inputIcon" />
                <input
                  type="text"
                  id="username"
                  className="input"
                  placeholder="Enter your student ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="formGroup">
              <label className="label" htmlFor="password">Password</label>
              <div className="inputWrapper">
                <Lock size={18} className="inputIcon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="button"
              disabled={loading}
            >
              {loading ? 'Authenticating...' : (
                <>
                  Secure Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="helpText">
            Need help accessing your account? <br />
            <a href="#" className="helpLink">Contact ICT Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  const hasRouter = useInRouterContext();

  if (!hasRouter) {
    return (
      <BrowserRouter>
        <LoginContent />
      </BrowserRouter>
    );
  }

  return <LoginContent />;
}