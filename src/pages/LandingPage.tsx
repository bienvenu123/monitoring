import { Link } from 'react-router-dom';

const features = [
  {
    icon: 'ti-building',
    title: 'Infrastructure Management',
    description: 'Manage schools, buildings, and classrooms from a single unified platform.',
  },
  {
    icon: 'ti-cpu',
    title: 'IoT Device Monitoring',
    description: 'Track lights, fans, AC units, and sensors with real-time health status.',
  },
  {
    icon: 'ti-chart-bar',
    title: 'Energy Analytics',
    description: 'Monitor consumption, costs, and savings with detailed charts and reports.',
  },
  {
    icon: 'ti-settings-automation',
    title: 'Smart Automation',
    description: 'Configure occupancy thresholds, automation rules, and schedules.',
  },
  {
    icon: 'ti-bell',
    title: 'Alerts & Notifications',
    description: 'Get instant alerts for device failures, anomalies, and high usage.',
  },
  {
    icon: 'ti-shield-check',
    title: 'Security & Audit',
    description: 'Role-based access, user sessions, and comprehensive audit logs.',
  },
];

const stats = [
  { value: '20+', label: 'API Modules' },
  { value: '100%', label: 'CRUD Coverage' },
  { value: '24/7', label: 'Monitoring' },
  { value: 'Real-time', label: 'Analytics' },
];

const avatars = [
  { bg: '#6C63FF', initials: 'AK' },
  { bg: '#9333ea', initials: 'SM' },
  { bg: '#4f46e5', initials: 'JL' },
  { bg: '#8b5cf6', initials: 'MR' },
];

export function LandingPage() {
  return (
    <div className="landing-page animate-fade-in">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <div className="landing-logo-icon">
              <i className="ti ti-bolt" />
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>
              SmartClass Monitor
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost">
              Sign In
            </Link>
            <Link to="/signup" className="btn-primary" style={{ padding: '10px 20px', fontSize: '14px' }}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero — two columns */}
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium"
              style={{
                background: 'rgba(108, 99, 255, 0.1)',
                color: 'var(--primary)',
                border: '1px solid rgba(108, 99, 255, 0.2)',
              }}
            >
              <i className="ti ti-sparkles" />
              Smart Classroom Monitoring Platform
            </div>

            <h1 className="hero-title">
              Monitor, Automate &amp; Optimize Your{' '}
              <span>Smart Classrooms</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              A complete IoT monitoring solution for educational institutions. Track energy usage,
              manage devices, automate classroom controls, and gain actionable insights.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup" className="btn-primary">
                Start Monitoring
                <i className="ti ti-arrow-right" />
              </Link>
              <a href="#features" className="btn-outline">
                Learn More
              </a>
            </div>

            {/* Social proof */}
            <div className="social-proof">
              <div className="avatar-stack">
                {avatars.map((a) => (
                  <span
                    key={a.initials}
                    style={{ background: a.bg }}
                  >
                    {a.initials}
                  </span>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-dark)' }}>
                  Trusted by 500+ institutions
                </p>
                <div className="mt-0.5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <i key={i} className="ti ti-star-filled text-sm" style={{ color: '#f59e0b' }} />
                  ))}
                  <span className="ml-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                    4.9/5 from educators
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column — dashboard preview */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="dashboard-preview animate-float-slow">
              <div className="preview-header">
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-dark)' }}>
                    Live Dashboard
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Real-time overview
                  </p>
                </div>
                <span
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                  style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <div className="preview-stat-grid">
                <div className="preview-stat">
                  <div className="preview-stat-value">24</div>
                  <div className="preview-stat-label">Active Devices</div>
                </div>
                <div className="preview-stat">
                  <div className="preview-stat-value">1.2k</div>
                  <div className="preview-stat-label">kWh Today</div>
                </div>
                <div className="preview-stat">
                  <div className="preview-stat-value">98%</div>
                  <div className="preview-stat-label">Uptime</div>
                </div>
                <div className="preview-stat">
                  <div className="preview-stat-value">3</div>
                  <div className="preview-stat-label">Open Alerts</div>
                </div>
              </div>

              <div className="preview-chart" />

              <p className="mt-3 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Energy consumption — last 7 days
              </p>
            </div>

            {/* Floating chips */}
            <div className="floating-chip chip-top-right animate-float animate-float-delay-1">
              <i className="ti ti-bolt" />
              Energy saved 12%
            </div>
            <div className="floating-chip chip-bottom-left animate-float animate-float-delay-2">
              <i className="ti ti-users" />
              42 students detected
            </div>
            <div className="floating-chip chip-bottom-right animate-float animate-float-delay-3">
              <i className="ti ti-temperature" />
              AC optimized
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="stats-bar py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold" style={{ color: 'var(--primary)' }}>
                {stat.value}
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-dark)' }}>
              Everything You Need
            </h2>
            <p className="mt-3" style={{ color: 'var(--text-muted)' }}>
              Comprehensive tools for modern smart classroom management
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">
                  <i className={`ti ${feature.icon}`} />
                </div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-dark)' }}>
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white">
            Ready to transform your classrooms?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Join the future of smart education with real-time monitoring and intelligent automation.
          </p>
          <ul className="mx-auto mt-8 flex max-w-md flex-col gap-3 text-left">
            {[
              'Full CRUD for 20+ resources',
              'Real-time charts & analytics',
              'Dark & light mode support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-white">
                <i className="ti ti-circle-check text-lg text-white/80" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/signup"
            className="mt-10 inline-flex items-center gap-2 rounded-[10px] bg-white px-8 py-3 text-base font-semibold transition-transform hover:-translate-y-0.5"
            style={{ color: 'var(--primary)' }}
          >
            Access Dashboard
            <i className="ti ti-arrow-right" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8" style={{ borderColor: 'var(--border)', background: 'white' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <i className="ti ti-bolt text-lg" style={{ color: 'var(--primary)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              SmartClass Monitor © 2026
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Smart Sys Solution
          </p>
        </div>
      </footer>
    </div>
  );
}
