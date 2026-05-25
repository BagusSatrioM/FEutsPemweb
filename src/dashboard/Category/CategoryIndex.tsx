import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Category = {
  id: number;
  nama: string;
};

export default function CategoryIndex() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`);
      if (!response.ok) throw new Error("Gagal mengambil data");
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setError("Gagal memuat data kategori");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const konfirmasi = confirm("Yakin ingin menghapus kategori ini?");
    if (!konfirmasi) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message);
        setTimeout(() => setError(null), 3000);
        return;
      }
      setSuccess("Kategori berhasil dihapus");
      setTimeout(() => setSuccess(null), 3000);
      fetchCategories();
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghapus");
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "'DM Sans', sans-serif", background: "#f8f9fc", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');

        .page-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid #e2e6f0;
        }
        .page-title-group {}
        .page-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #3b6ef5;
          margin-bottom: 0.25rem;
        }
        .page-title {
          font-family: 'DM Serif Display', serif;
          font-size: 2rem;
          color: #0f1729;
          margin: 0;
          line-height: 1.1;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #0f1729;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .btn-primary:hover {
          background: #3b6ef5;
          transform: translateY(-1px);
        }
        .alert {
          padding: 0.85rem 1.2rem;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .alert-success { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
        .alert-error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
        .table-card {
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e2e6f0;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(15,23,41,0.06);
        }
        .table-stats {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid #e2e6f0;
          font-size: 0.8rem;
          color: #6b7a99;
          font-weight: 500;
        }
        .table-stats span { color: #0f1729; font-weight: 700; }
        table { width: 100%; border-collapse: collapse; }
        thead tr {
          background: #f4f6fb;
        }
        th {
          padding: 0.75rem 1.25rem;
          text-align: left;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6b7a99;
        }
        td {
          padding: 1rem 1.25rem;
          font-size: 0.875rem;
          color: #1e2d4d;
          border-top: 1px solid #f0f2f8;
        }
        tr:hover td { background: #f8f9fc; }
        .badge-index {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          background: #eef1fb;
          color: #3b6ef5;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
        }
        .category-name {
          font-weight: 600;
          color: #0f1729;
        }
        .action-cell { display: flex; gap: 0.5rem; align-items: center; }
        .btn-edit {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: 5px;
          text-decoration: none;
          background: #eef1fb;
          color: #3b6ef5;
          transition: background 0.15s;
          border: none;
          cursor: pointer;
        }
        .btn-edit:hover { background: #dce3fb; }
        .btn-delete {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: 5px;
          background: #fef2f2;
          color: #dc2626;
          border: none;
          cursor: pointer;
          transition: background 0.15s;
        }
        .btn-delete:hover { background: #fee2e2; }
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: #6b7a99;
        }
        .empty-state svg { margin-bottom: 1rem; opacity: 0.35; }
        .empty-state p { font-size: 0.9rem; margin: 0; }
        .loading-state {
          text-align: center;
          padding: 3rem;
          color: #6b7a99;
          font-size: 0.875rem;
        }
        .dot-pulse { display: inline-flex; gap: 4px; }
        .dot-pulse span {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #3b6ef5;
          animation: pulse 1.2s ease-in-out infinite;
        }
        .dot-pulse span:nth-child(2) { animation-delay: 0.2s; }
        .dot-pulse span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes pulse { 0%,80%,100%{opacity:0.2} 40%{opacity:1} }
      `}</style>

      <div className="page-header">
        <div className="page-title-group">
          <div className="page-label">Master Data</div>
          <h1 className="page-title">Kategori Event</h1>
        </div>
        <Link to="/dashboard/category/create" className="btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Tambah Kategori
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
              Menampilkan <span>{categories.length}</span> kategori
            </div>
            <table>
              <thead>
                <tr>
                  <th style={{width:"60px"}}>#</th>
                  <th>Nama Kategori</th>
                  <th style={{width:"160px", textAlign:"center"}}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={3}>
                      <div className="empty-state">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6b7a99" strokeWidth="1.5"><path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z"/></svg>
                        <p>Belum ada kategori tersedia</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  categories.map((cat, index) => (
                    <tr key={cat.id}>
                      <td><span className="badge-index">{index + 1}</span></td>
                      <td><span className="category-name">{cat.nama}</span></td>
                      <td>
                        <div className="action-cell" style={{justifyContent:"center"}}>
                          <Link to={`/dashboard/category/update/${cat.id}`} className="btn-edit">Edit</Link>
                          <button onClick={() => handleDelete(cat.id)} className="btn-delete">Hapus</button>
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
