import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Pembicara = {
  id: number;
  nama: string;
  email: string;
  bio: string | null;
  role: string | null;
};

export default function SeminarIndex() {
  const [pembicara, setPembicara] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { fetchPembicara(); }, []);

  const fetchPembicara = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara`);
      if (!response.ok) throw new Error("Gagal mengambil data");
      const data = await response.json();
      setPembicara(data);
    } catch (err) {
      setError("Gagal memuat data pembicara");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const konfirmasi = confirm("Yakin ingin menghapus pembicara ini?");
    if (!konfirmasi) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message);
        setTimeout(() => setError(null), 3000);
        return;
      }
      setSuccess("Pembicara berhasil dihapus");
      setTimeout(() => setSuccess(null), 3000);
      fetchPembicara();
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghapus");
      setTimeout(() => setError(null), 3000);
    }
  };

  const getInitials = (nama: string) =>
    nama.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();

  const avatarColors = [
    "#3b6ef5", "#0ea5e9", "#8b5cf6", "#ec4899", "#f59e0b",
    "#10b981", "#ef4444", "#6366f1",
  ];

  return (
    <div style={{ padding: "2rem", fontFamily: "'DM Sans', sans-serif", background: "#f8f9fc", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        .page-header { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:2rem; padding-bottom:1.5rem; border-bottom:1px solid #e2e6f0; }
        .page-label { font-size:0.7rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#3b6ef5; margin-bottom:0.25rem; }
        .page-title { font-family:'DM Serif Display',serif; font-size:2rem; color:#0f1729; margin:0; line-height:1.1; }
        .btn-primary { display:inline-flex; align-items:center; gap:0.4rem; background:#0f1729; color:#fff; font-family:'DM Sans',sans-serif; font-size:0.8rem; font-weight:600; letter-spacing:0.05em; padding:0.6rem 1.2rem; border-radius:6px; text-decoration:none; transition:background 0.2s,transform 0.15s; }
        .btn-primary:hover { background:#3b6ef5; transform:translateY(-1px); }
        .alert { padding:0.85rem 1.2rem; border-radius:8px; font-size:0.875rem; font-weight:500; margin-bottom:1.25rem; }
        .alert-success { background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; }
        .alert-error { background:#fef2f2; color:#991b1b; border:1px solid #fecaca; }
        .table-card { background:#fff; border-radius:12px; border:1px solid #e2e6f0; overflow:hidden; box-shadow:0 1px 3px rgba(15,23,41,0.06); }
        .table-stats { padding:1rem 1.5rem; border-bottom:1px solid #e2e6f0; font-size:0.8rem; color:#6b7a99; font-weight:500; }
        .table-stats span { color:#0f1729; font-weight:700; }
        table { width:100%; border-collapse:collapse; }
        thead tr { background:#f4f6fb; }
        th { padding:0.75rem 1.25rem; text-align:left; font-size:0.7rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#6b7a99; white-space:nowrap; }
        td { padding:0.9rem 1.25rem; font-size:0.875rem; color:#1e2d4d; border-top:1px solid #f0f2f8; vertical-align:middle; }
        tr:hover td { background:#f8f9fc; }
        .speaker-cell { display:flex; align-items:center; gap:0.85rem; }
        .avatar { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:0.75rem; font-weight:700; color:#fff; flex-shrink:0; }
        .speaker-name { font-weight:700; color:#0f1729; font-size:0.875rem; }
        .speaker-email { font-size:0.75rem; color:#6b7a99; margin-top:1px; }
        .role-tag { display:inline-block; padding:0.2rem 0.65rem; border-radius:20px; font-size:0.72rem; font-weight:600; background:#f0f4ff; color:#3b6ef5; }
        .bio-cell { font-size:0.8rem; color:#4b5980; max-width:220px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .action-cell { display:flex; gap:0.4rem; align-items:center; }
        .btn-edit { font-size:0.75rem; font-weight:600; padding:0.3rem 0.75rem; border-radius:5px; text-decoration:none; background:#eef1fb; color:#3b6ef5; border:none; cursor:pointer; transition:background 0.15s; }
        .btn-edit:hover { background:#dce3fb; }
        .btn-delete { font-size:0.75rem; font-weight:600; padding:0.3rem 0.75rem; border-radius:5px; background:#fef2f2; color:#dc2626; border:none; cursor:pointer; transition:background 0.15s; }
        .btn-delete:hover { background:#fee2e2; }
        .empty-state { text-align:center; padding:4rem 2rem; color:#6b7a99; }
        .empty-state p { font-size:0.9rem; margin:0.5rem 0 0; }
        .loading-state { text-align:center; padding:3rem; color:#6b7a99; font-size:0.875rem; }
        .dot-pulse { display:inline-flex; gap:4px; }
        .dot-pulse span { width:6px; height:6px; border-radius:50%; background:#3b6ef5; animation:pulse 1.2s ease-in-out infinite; }
        .dot-pulse span:nth-child(2){animation-delay:0.2s}
        .dot-pulse span:nth-child(3){animation-delay:0.4s}
        @keyframes pulse{0%,80%,100%{opacity:0.2}40%{opacity:1}}
      `}</style>

      <div className="page-header">
        <div>
          <div className="page-label">Manajemen</div>
          <h1 className="page-title">Daftar Pembicara</h1>
        </div>
        <Link to="/dashboard/seminar/speaker" className="btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Tambah Pembicara
        </Link>
      </div>

      {success && <div className="alert alert-success">✓ {success}</div>}
      {error && <div className="alert alert-error">⚠ {error}</div>}

      <div className="table-card">
        {loading ? (
          <div className="loading-state">
            <div className="dot-pulse"><span/><span/><span/></div>
            <p style={{marginTop:"0.75rem"}}>Memuat data...</p>
          </div>
        ) : (
          <>
            <div className="table-stats">
              Total <span>{pembicara.length}</span> pembicara terdaftar
            </div>
            <table>
              <thead>
                <tr>
                  <th style={{width:"50px"}}>#</th>
                  <th>Pembicara</th>
                  <th>Role</th>
                  <th>Bio</th>
                  <th style={{textAlign:"center"}}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pembicara.length === 0 ? (
                  <tr><td colSpan={5}>
                    <div className="empty-state">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6b7a99" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <p>Belum ada pembicara terdaftar</p>
                    </div>
                  </td></tr>
                ) : (
                  pembicara.map((item, index) => (
                    <tr key={item.id}>
                      <td>
                        <span style={{
                          display:"inline-flex", alignItems:"center", justifyContent:"center",
                          width:"26px", height:"26px", background:"#eef1fb", color:"#3b6ef5",
                          borderRadius:"6px", fontSize:"0.75rem", fontWeight:700
                        }}>{index + 1}</span>
                      </td>
                      <td>
                        <div className="speaker-cell">
                          <div
                            className="avatar"
                            style={{ background: avatarColors[index % avatarColors.length] }}
                          >
                            {getInitials(item.nama)}
                          </div>
                          <div>
                            <div className="speaker-name">{item.nama}</div>
                            <div className="speaker-email">{item.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {item.role
                          ? <span className="role-tag">{item.role}</span>
                          : <span style={{color:"#c0c8d8", fontSize:"0.8rem"}}>—</span>
                        }
                      </td>
                      <td>
                        <div className="bio-cell">{item.bio ?? <span style={{color:"#c0c8d8"}}>—</span>}</div>
                      </td>
                      <td>
                        <div className="action-cell" style={{justifyContent:"center"}}>
                          <Link to={`/dashboard/seminar/speaker/update/${item.id}`} className="btn-edit">Edit</Link>
                          <button onClick={() => handleDelete(item.id)} className="btn-delete">Hapus</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
