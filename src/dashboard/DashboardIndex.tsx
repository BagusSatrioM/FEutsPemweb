export default function DashboardIndex() {
  const stats = [
    {
      label: "Total Event",
      value: "12",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
      color: "#3b6ef5",
      bg: "#eef1fb",
      trend: "+2 bulan ini",
      trendUp: true,
    },
    {
      label: "Total User",
      value: "230",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-3-3.87"/>
          <path d="M16 3.13a4 4 0 010 7.75"/>
        </svg>
      ),
      color: "#0ea5e9",
      bg: "#e0f2fe",
      trend: "+18 bulan ini",
      trendUp: true,
    },
    {
      label: "Tingkat Keaktifan",
      value: "87%",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
          <polyline points="16 7 22 7 22 13"/>
        </svg>
      ),
      color: "#10b981",
      bg: "#d1fae5",
      trend: "+3% dari kemarin",
      trendUp: true,
    },
  ];

  const quickLinks = [
    { label: "Tambah Event", href: "/dashboard/event/new", icon: "📅" },
    { label: "Tambah Kategori", href: "/dashboard/category/create", icon: "🗂️" },
    { label: "Tambah Pembicara", href: "/dashboard/seminar/speaker", icon: "🎤" },
  ];

  return (
    <div style={{ padding: "2rem", fontFamily: "'DM Sans', sans-serif", background: "#f8f9fc", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');

        .dash-header {
          background: linear-gradient(135deg, #0f1729 0%, #1e3a8a 60%, #3b6ef5 100%);
          border-radius: 14px;
          padding: 2.5rem 2.5rem;
          margin-bottom: 2rem;
          position: relative;
          overflow: hidden;
        }
        .dash-header::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 180px; height: 180px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .dash-header::after {
          content: '';
          position: absolute;
          bottom: -60px; left: 30%;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
        }
        .dash-header-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.5rem;
        }
        .dash-header-title {
          font-family: 'DM Serif Display', serif;
          font-size: 2.2rem;
          color: #fff;
          margin: 0 0 0.4rem;
          line-height: 1.1;
        }
        .dash-header-sub {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.6);
          font-weight: 400;
        }
        .dash-date {
          position: absolute;
          top: 2rem; right: 2rem;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 8px;
          padding: 0.5rem 1rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(255,255,255,0.7);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e2e6f0;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(15,23,41,0.06);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(15,23,41,0.1);
        }
        .stat-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 1rem; }
        .stat-icon {
          width: 44px; height: 44px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
        }
        .stat-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #6b7a99;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }
        .stat-value {
          font-family: 'DM Serif Display', serif;
          font-size: 2.2rem;
          color: #0f1729;
          line-height: 1;
          margin-bottom: 0.75rem;
        }
        .stat-trend {
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .trend-up { color: #10b981; }
        .divider {
          height: 1px;
          background: #e2e6f0;
          margin: 0 0 2rem;
        }
        .section-title {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7a99;
          margin-bottom: 1rem;
        }
        .quick-links {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .quick-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #fff;
          border: 1px solid #e2e6f0;
          border-radius: 8px;
          padding: 0.6rem 1.1rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: #1e2d4d;
          text-decoration: none;
          transition: all 0.15s;
          box-shadow: 0 1px 2px rgba(15,23,41,0.05);
        }
        .quick-link:hover {
          border-color: #3b6ef5;
          color: #3b6ef5;
          background: #f0f4ff;
          transform: translateY(-1px);
        }
      `}</style>

      {/* Header */}
      <div className="dash-header">
        <div className="dash-date">
          {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
        <div className="dash-header-label">Invofest — Panel Admin</div>
        <h1 className="dash-header-title">Selamat Datang 👋</h1>
        <p className="dash-header-sub">Berikut ringkasan aktivitas sistem hari ini.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-top">
              <div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
              <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div style={{ height: "4px", borderRadius: "4px", background: "#f0f2f8", marginBottom: "0.75rem" }}>
              <div style={{ height: "100%", borderRadius: "4px", background: s.color, width: s.label === "Tingkat Keaktifan" ? s.value : "60%" }} />
            </div>
            <div className={`stat-trend trend-up`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="18 15 12 9 6 15"/>
              </svg>
              {s.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="divider" />

      {/* Quick Links */}
      <div className="section-title">Akses Cepat</div>
      <div className="quick-links">
        {quickLinks.map((link) => (
          <a href={link.href} key={link.label} className="quick-link">
            <span>{link.icon}</span>
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
