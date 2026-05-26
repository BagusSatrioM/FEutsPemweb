# 🎯 Invofest Dashboard — Re-Engineering Project

> **Tugas Praktik Re-Engineering Invofest**  
> Program Studi D4 Teknik Informatika — Sekolah Vokasi  
> Universitas Harkat Negeri

---

## 👤 Identitas Mahasiswa

| Field | Detail |
|---|---|
| **Nama** | Bagus Satrio Mahardika |
| **NIM** | 24090042 |
| **Kelas** | 4B |
| **Program Studi** | D4 Teknik Informatika |
| **Fakultas** | Sekolah Vokasi |

---

## 📋 Deskripsi Proyek

Proyek ini merupakan hasil **re-engineering** dari aplikasi dashboard manajemen event **Invofest**. Aplikasi ini dirancang untuk mengelola data event, kategori event, dan pembicara seminar secara efisien melalui antarmuka berbasis web yang modern dan profesional.

Perubahan utama yang dilakukan meliputi perbaikan arsitektur frontend-backend, penyesuaian nama field agar konsisten antara database dan tampilan, serta redesign tampilan menjadi lebih profesional dan bersih.

---

## 🛠️ Teknologi yang Digunakan

### Frontend
| Teknologi | Versi | Keterangan |
|---|---|---|
| React | ^18 | UI Library |
| TypeScript | ^5 | Type safety |
| Vite | ^5 | Build tool |
| React Router DOM | ^6 | Client-side routing |
| React Hook Form | ^7 | Form management |
| Zod | ^3 | Schema validation |
| Tailwind CSS | ^3 | Utility-first CSS |
| Lucide React | latest | Icon library |

### Backend
| Teknologi | Versi | Keterangan |
|---|---|---|
| Node.js | v22 | Runtime |
| Express | ^5 | Web framework |
| TypeScript | ^5 | Type safety |
| Prisma ORM | ^6 | Database ORM |
| tsx | ^4 | TypeScript executor |
| CORS | ^2 | Cross-origin resource sharing |
| dotenv | ^17 | Environment variables |

### Database & Deployment
| Layanan | Keterangan |
|---|---|
| **Supabase** | PostgreSQL cloud database |
| **Railway** | Backend deployment |
| **Vercel** | Frontend deployment |

---

## 🗄️ Struktur Database

```
CategoryEvent
├── id         (INT, Primary Key)
├── nama       (TEXT, required)
├── deskripsi  (TEXT, optional)
├── createdAt  (TIMESTAMP)
└── updatedAt  (TIMESTAMP)

Pembicara
├── id         (INT, Primary Key)
├── nama       (TEXT, required)
├── email      (TEXT, unique, required)
├── bio        (TEXT, optional)
├── role       (TEXT, optional)
├── foto       (TEXT, optional)
├── createdAt  (TIMESTAMP)
└── updatedAt  (TIMESTAMP)

Event
├── id          (INT, Primary Key)
├── nama        (TEXT, required)
├── deskripsi   (TEXT, optional)
├── tanggal     (TIMESTAMP, required)
├── lokasi      (TEXT, required)
├── kapasitas   (INT, required)
├── categoryId  (INT, Foreign Key → CategoryEvent)
├── pembicaraId (INT, Foreign Key → Pembicara)
├── createdAt   (TIMESTAMP)
└── updatedAt   (TIMESTAMP)
```

---

## 📁 Struktur Folder

```
project/
├── frontend/
│   └── src/
│       ├── Components/
│       │   ├── Layout/
│       │   └── UI/
│       │       ├── InputText.tsx
│       │       ├── InputDate.tsx
│       │       ├── Select.tsx
│       │       ├── TextArea.tsx
│       │       └── Button.tsx
│       └── pages/
│           └── dashboard/
│               ├── DashboardIndex.tsx
│               ├── Biodata/
│               │   └── BiodataIndex.tsx
│               ├── Category/
│               │   ├── CategoryIndex.tsx
│               │   ├── CreateCategory.tsx
│               │   └── UpdateCategory.tsx
│               ├── Event/
│               │   ├── EventIndex.tsx
│               │   ├── CreateEvent.tsx
│               │   └── UpdateEvent.tsx
│               └── Seminar/
│                   ├── SeminarIndex.tsx
│                   ├── SpeakCreate.tsx
│                   └── UpdateSpeaker.tsx
│
└── backend/
    └── src/
        ├── index.ts
        ├── Controllers/
        │   ├── CategoryControllers.ts
        │   ├── EventControllers.ts
        │   └── PembicaraControllers.ts
        ├── Routes/
        │   ├── CategoryRoutes.ts
        │   ├── EventRoutes.ts
        │   └── PembicaraRoutes.ts
        └── lib/
            └── Db.ts
```

---


## 📸 Tampilan Aplikasi

### 🏠 Dashboard
Halaman utama dengan ringkasan statistik sistem, tanggal real-time, dan akses cepat ke fitur utama.

![Dashboard](ss_dashboard.png)

---

### 🗂️ Kategori Event
Halaman manajemen kategori event dengan tampilan tabel profesional dan fitur tambah, edit, hapus.

![Kategori Event](ss_category.png)

---

### 📅 Daftar Event
Halaman manajemen event lengkap dengan kolom kategori, pembicara, tanggal, lokasi, dan kapasitas.

![Daftar Event](ss_event.png)

---

### 👤 Biodata Mahasiswa
Halaman profil mahasiswa dengan kartu informasi dan avatar inisial.

![Biodata](ss_biodata.png)

---

### 📝 Form Tambah Event
Form input event dengan validasi Zod, dropdown kategori dan pembicara dari database.

![Form Event](ss_form.png)

---

