import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const checklist = [
  'Real-time device monitoring',
  'Energy consumption analytics',
  'Automated classroom controls',
  'Instant alerts & notifications',
  'Role-based access control',
];

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back! Login successful');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-page${darkMode ? ' login-dark' : ''}`}>
      {/* Left panel */}
      <aside className="login-left">
        <div className="login-deco-circle" />

        <div className="login-left-logo">
          <div className="login-left-logo-icon">
            <i className="ti ti-bolt" />
          </div>
          <span className="login-left-logo-text">SmartClass Monitor</span>
        </div>

        <div className="login-left-content">
          <h2 className="login-left-heading">Intelligent Classroom Monitoring System</h2>
          <p className="login-left-subtitle">
            Monitor devices, track energy consumption, manage alerts, and automate your smart
            classrooms from one powerful dashboard.
          </p>
          <ul className="login-checklist">
            {checklist.map((item) => (
              <li key={item}>
                <i className="ti ti-check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="login-left-footer">© 2026 Smart Sys Solution. All rights reserved.</p>
      </aside>

      {/* Right panel */}
      <main className="login-right">
        <div className="login-right-top">
          <Link to="/" className="login-back-link">
            <i className="ti ti-arrow-left" />
            Back to home
          </Link>
          <button
            type="button"
            className="login-theme-toggle"
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`ti ${darkMode ? 'ti-sun' : 'ti-moon'}`} />
          </button>
        </div>

        <div className="login-form-wrap">
          <div className="login-form-inner">
            <div className="login-mobile-logo">
              <div className="login-mobile-logo-icon">
                <i className="ti ti-bolt" />
              </div>
              <span className="login-mobile-logo-text">SmartClass Monitor</span>
            </div>

            <h1 className="login-heading">Welcome back</h1>
            <p className="login-subtitle">Sign in to access your monitoring dashboard</p>

            <form onSubmit={handleSubmit} className="login-form">
              <div>
                <label className="login-label" htmlFor="email">
                  Email address
                </label>
                <div className="login-field-wrap">
                  <i className="ti ti-mail login-field-icon" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@school.com"
                    className="login-field"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <div className="login-label-row">
                  <label className="login-label" htmlFor="password">
                    Password
                  </label>
                  <a
                    href="#"
                    className="login-forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      toast('Contact your administrator to reset your password');
                    }}
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="login-field-wrap">
                  <i className="ti ti-lock login-field-icon" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="login-field has-toggle"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="login-field-toggle"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <i className={`ti ${showPassword ? 'ti-eye-off' : 'ti-eye'}`} />
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="login-submit">
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="login-request-access">
              Don&apos;t have an account?{' '}
              <Link to="/signup">Request access</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
