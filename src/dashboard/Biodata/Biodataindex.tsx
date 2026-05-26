import { User, Hash, Users, Monitor, Building2, MapPin } from "lucide-react";

export default function BiodataIndex() {
  const biodata = [
    { label: "Nama Lengkap", value: "Bagus Satrio Mahardika", icon: <User className="w-4 h-4" /> },
    { label: "NIM", value: "24090042", icon: <Hash className="w-4 h-4" /> },
    { label: "Kelas", value: "4B", icon: <Users className="w-4 h-4" /> },
    { label: "Program Studi", value: "D4 Teknik Informatika", icon: <Monitor className="w-4 h-4" /> },
    { label: "Fakultas", value: "Sekolah Vokasi", icon: <Building2 className="w-4 h-4" /> },
    { label: "Alamat", value: "Pemalang", icon: <MapPin className="w-4 h-4" /> },
  ];

  return (
    <div style={{ padding: "2rem", fontFamily: "'DM Sans', sans-serif", background: "#f8f9fc", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');

        .bio-header {
          background: linear-gradient(135deg, #0f1729 0%, #1e3a8a 60%, #3b6ef5 100%);
          border-radius: 14px;
          padding: 2.5rem;
          margin-bottom: 2rem;
          position: relative;
          overflow: hidden;
        }
        .bio-header::before {
          content: '';
          position: absolute;
          top: -50px; right: -50px;
          width: 200px; height: 200px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .bio-header::after {
          content: '';
          position: absolute;
          bottom: -70px; left: 35%;
          width: 260px; height: 260px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
        }
        .bio-header-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.5rem;
        }
        .bio-header-title {
          font-family: 'DM Serif Display', serif;
          font-size: 2.2rem;
          color: #fff;
          margin: 0 0 0.4rem;
          line-height: 1.1;
        }
        .bio-header-sub {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.55);
          font-weight: 400;
        }
        .bio-layout {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .bio-sidebar {
          width: 260px;
          flex-shrink: 0;
        }
        .profile-card {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e2e6f0;
          box-shadow: 0 1px 3px rgba(15,23,41,0.06);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }
        .profile-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #e2e6f0;
          box-shadow: 0 4px 12px rgba(15,23,41,0.12);
        }
        .profile-avatar-fallback {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b6ef5, #0ea5e9);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Serif Display', serif;
          font-size: 2.5rem;
          color: #fff;
          box-shadow: 0 4px 12px rgba(59,110,245,0.3);
        }
        .profile-name {
          text-align: center;
        }
        .profile-name h2 {
          font-family: 'DM Serif Display', serif;
          font-size: 1.15rem;
          color: #0f1729;
          margin: 0 0 0.2rem;
          line-height: 1.2;
        }
        .profile-name p {
          font-size: 0.78rem;
          color: #6b7a99;
          font-weight: 500;
          margin: 0;
        }
        .profile-badges {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
        }
        .profile-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.5rem;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 600;
        }
        .badge-active { background: #d1fae5; color: #065f46; }
        .badge-class { background: #eef1fb; color: #3b6ef5; }
        .bio-grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
          align-content: start;
        }
        .bio-item {
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e2e6f0;
          padding: 1.25rem;
          box-shadow: 0 1px 3px rgba(15,23,41,0.05);
          transition: transform 0.15s, box-shadow 0.15s;
          cursor: default;
        }
        .bio-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(15,23,41,0.08);
        }
        .bio-item-top {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.85rem;
        }
        .bio-icon {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: #eef1fb;
          color: #3b6ef5;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .bio-label {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6b7a99;
        }
        .bio-value {
          font-size: 1rem;
          font-weight: 700;
          color: #0f1729;
          line-height: 1.2;
        }
        .bio-accent {
          height: 3px;
          border-radius: 3px;
          background: linear-gradient(90deg, #3b6ef5, #0ea5e9);
          margin-top: 0.85rem;
        }
        @media (max-width: 768px) {
          .bio-sidebar { width: 100%; }
          .profile-card { flex-direction: row; align-items: center; gap: 1.5rem; padding: 1.25rem; }
          .profile-avatar, .profile-avatar-fallback { width: 80px; height: 80px; font-size: 1.8rem; }
        }
      `}</style>

      {/* Header */}
      <div className="bio-header">
        <div className="bio-header-label">Universitas Harkat Negeri</div>
        <h1 className="bio-header-title">Biodata Mahasiswa</h1>
        <p className="bio-header-sub">D4 Teknik Informatika — Sekolah Vokasi</p>
      </div>

      {/* Content */}
      <div className="bio-layout">

        {/* Sidebar */}
        <div className="bio-sidebar">
          <div className="profile-card">
            <img
              src="./frontend/img/FotoProfil.JPG"
              alt="Foto Profil"
              className="profile-avatar"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = document.createElement("div");
                fallback.className = "profile-avatar-fallback";
                fallback.textContent = "BSM";
                target.parentNode?.insertBefore(fallback, target);
              }}
            />
            <div className="profile-name">
              <h2>Bagus Satrio Mahardika</h2>
              <p>24090042</p>
            </div>
            <div className="profile-badges">
              <div className="profile-badge badge-active">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Mahasiswa Aktif
              </div>
              <div className="profile-badge badge-class">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                Kelas 4B
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="bio-grid">
          {biodata.map((item) => (
            <div className="bio-item" key={item.label}>
              <div className="bio-item-top">
                <div className="bio-icon">{item.icon}</div>
                <div className="bio-label">{item.label}</div>
              </div>
              <div className="bio-value">{item.value}</div>
              <div className="bio-accent" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}