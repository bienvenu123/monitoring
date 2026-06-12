import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const benefits = [
  'Access real-time classroom monitoring',
  'View energy and occupancy analytics',
  'Receive alerts and notifications',
  'Manage devices from one dashboard',
  'Instant account activation',
];

export function SignUpPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await register({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
      });
      toast.success('Account created! Welcome to SmartClass Monitor');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-page${darkMode ? ' login-dark' : ''}`}>
      <aside className="login-left">
        <div className="login-deco-circle" />

        <div className="login-left-logo">
          <div className="login-left-logo-icon">
            <i className="ti ti-bolt" />
          </div>
          <span className="login-left-logo-text">SmartClass Monitor</span>
        </div>

        <div className="login-left-content">
          <h2 className="login-left-heading">Request Access &amp; Get Started</h2>
          <p className="login-left-subtitle">
            Create your account in seconds and start monitoring smart classrooms. Your account is
            activated immediately after registration.
          </p>
          <ul className="login-checklist">
            {benefits.map((item) => (
              <li key={item}>
                <i className="ti ti-check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="login-left-footer">© 2026 Smart Sys Solution. All rights reserved.</p>
      </aside>

      <main className="login-right">
        <div className="login-right-top">
          <Link to="/login" className="login-back-link">
            <i className="ti ti-arrow-left" />
            Back to sign in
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
          <div className="login-form-inner signup-form-inner">
            <div className="login-mobile-logo">
              <div className="login-mobile-logo-icon">
                <i className="ti ti-bolt" />
              </div>
              <span className="login-mobile-logo-text">SmartClass Monitor</span>
            </div>

            <h1 className="login-heading">Create your account</h1>
            <p className="login-subtitle">Fill in your details to request access</p>

            <form onSubmit={handleSubmit} className="login-form signup-form">
              <div className="signup-name-row">
                <div>
                  <label className="login-label" htmlFor="firstName">
                    First name
                  </label>
                  <div className="login-field-wrap">
                    <i className="ti ti-user login-field-icon" />
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      className="login-field"
                      autoComplete="given-name"
                    />
                  </div>
                </div>
                <div>
                  <label className="login-label" htmlFor="lastName">
                    Last name
                  </label>
                  <div className="login-field-wrap">
                    <i className="ti ti-user login-field-icon" />
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="login-field"
                      autoComplete="family-name"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="login-label" htmlFor="signup-email">
                  Email address
                </label>
                <div className="login-field-wrap">
                  <i className="ti ti-mail login-field-icon" />
                  <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@school.com"
                    className="login-field"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label className="login-label" htmlFor="phone">
                  Phone <span className="login-optional">(optional)</span>
                </label>
                <div className="login-field-wrap">
                  <i className="ti ti-phone login-field-icon" />
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 00 00 00 00"
                    className="login-field"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div>
                <label className="login-label" htmlFor="signup-password">
                  Password
                </label>
                <div className="login-field-wrap">
                  <i className="ti ti-lock login-field-icon" />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="login-field has-toggle"
                    autoComplete="new-password"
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

              <div>
                <label className="login-label" htmlFor="confirmPassword">
                  Confirm password
                </label>
                <div className="login-field-wrap">
                  <i className="ti ti-lock login-field-icon" />
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    className="login-field"
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="login-submit">
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="login-request-access">
              Already have an account?{' '}
              <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
