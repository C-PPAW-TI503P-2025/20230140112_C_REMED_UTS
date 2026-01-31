# 📚 Library System with Geolocation (UCP 1)

Proyek ini adalah sistem manajemen perpustakaan sederhana yang dikembangkan untuk memenuhi tugas **Ujian Capaian Pembelajaran 1 (UCP 1)** mata kuliah **Pengembangan Aplikasi Web**.

Sistem ini memiliki fitur unik **Peminjaman Berbasis Lokasi (Geolocation)**, di mana koordinat pengguna dicatat saat melakukan peminjaman buku. Autentikasi dan Role disimulasikan menggunakan HTTP Headers sesuai spesifikasi soal tanpa menggunakan JWT.

---

## 👨‍🎓 Identitas Mahasiswa
* **Nama:** Khonsadiya Nasywa Salsabila
* **NIM:** 20230140112
* **Mata Kuliah:** Pengembangan Aplikasi Web 
* **Dosen:** Ir. Asroni, S.T., M.Eng
* **Program Studi:** Teknologi Informasi
* **Fakultas:** Teknik

---

## 🛠️ Tech Stack
**Backend:**
* Node.js & Express.js
* Sequelize ORM (MySQL)
* CORS & Body Parser

**Frontend:**
* React.js (Vite)
* CSS Modern (Neumorphism, Glassmorphism, & Premium UI)
* Axios (API Client)
* React Hot Toast (Notifikasi)

---

## ⚙️ Fitur Utama & Bisnis Logic
1.  **Simulasi Role & Autentikasi:** Menggunakan Custom Middleware untuk mengecek header `x-user-role`.
    * Jika `x-user-role = 'admin'`, akses fitur Admin diberikan.
    * Jika `x-user-role = 'user'`, akses fitur Peminjaman diberikan.
2.  **Geolocation Tracking:** Menyimpan data `latitude` dan `longitude` pengguna ke dalam database saat meminjam buku.
3.  **Manajemen Buku (Admin):** CRUD (Create, Read, Update, Delete) data buku.
4.  **Peminjaman Buku (User):** Mengurangi stok buku secara otomatis dan mencatat log peminjaman.

---

## 🗄️ Struktur Database
Sesuai spesifikasi soal, terdapat 2 tabel utama:

1.  **Books**
    * `id`: Primary Key
    * `title`: String
    * `author`: String
    * `stock`: Integer

2.  **BorrowLogs**
    * `id`: Primary Key
    * `userId`: Integer (Disimulasikan dari input frontend/header)
    * `bookId`: Integer (Foreign Key)
    * `borrowDate`: Date
    * `latitude`: Float
    * `longitude`: Float

---

## 🚀 Cara Menjalankan Aplikasi

### 1. Setup Backend
Pastikan Anda sudah menginstall Node.js dan MySQL.
```bash
cd library-geolocation
npm install
# Sesuaikan konfigurasi database di config/config.json
npx sequelize-cli db:create
npx sequelize-cli db:migrate
node app.js
Backend berjalan di http://localhost:3000

2. Setup Frontend
cd library-frontend
npm install
npm run dev
Frontend berjalan di http://localhost:5173
```
---
### 📮 Dokumentasi Postman (API Testing)

Gunakan panduan ini untuk menguji backend secara manual menggunakan Postman.

#### 🌐 1. Public Routes (Tanpa Header Khusus)

**1. Lihat Semua Buku**
* **URL:** `http://localhost:3000/api/books`
* **Method:** `GET`
* **Deskripsi:** Mengambil semua daftar buku yang tersedia.
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 222602" src="https://github.com/user-attachments/assets/48474d4e-afc9-4847-a0c7-9a0ce8803fd8" />**

**2. Detail Buku**
* **URL:** `http://localhost:3000/api/books/1`
* **Method:** `GET`
* **Deskripsi:** Mengambil detail satu buku berdasarkan ID (ganti `1` dengan ID buku yang ada).
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 222704" src="https://github.com/user-attachments/assets/2cf19c14-417e-4b8c-83e4-fdff8e45fa5c" />**

---

#### 🛡️ 2. Admin Routes (Mode Pengelola)

> **PENTING:** Wajib menyertakan Header `x-user-role: admin` pada bagian **Headers** di Postman.

**1. Tambah Buku Baru**
* **URL:** `http://localhost:3000/api/books`
* **Method:** `POST`
* **Headers:** `x-user-role: admin`
* **Body (raw JSON):**
```json
{ "title": "Belajar Node JS", "author": "Khonsadiya", "stock": 5 }
```
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 001136" src="https://github.com/user-attachments/assets/e27ff683-7b1f-4e60-bc6e-af2dbf6d84e7" />**
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 001150" src="https://github.com/user-attachments/assets/bfa02989-5216-4f75-8857-a86cbe290db5" />**



**2. Update Buku**
* **URL:** `http://localhost:3000/api/books/1`
* **Method:** `PUT`
* **Headers:** `x-user-role: admin`
* **Body (raw JSON):**
```json
{ "title": "Belajar Node JS", "author": "Khonsadiya", "stock": 7 }
```
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 223225" src="https://github.com/user-attachments/assets/eac5491f-7dba-4fd4-9bfb-5580ae59b920" />**
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 223217" src="https://github.com/user-attachments/assets/be18fe77-abae-478d-bc5a-67ca118b781b" />**


**3. Hapus Buku**
* **URL:** `http://localhost:3000/api/books/1`
* **Method:** `DELETE`
* **Headers:** `x-user-role: admin`
---

**<img width="1920" height="1080" alt="Screenshot 2026-01-31 002649" src="https://github.com/user-attachments/assets/3b52c941-e784-40ab-aa9f-882caa83aee6" />**


#### 👤 3. User Routes (Mode Peminjam)

> **PENTING:** Wajib menyertakan Header `x-user-role: user` dan `x-user-id` pada bagian Headers di Postman.

**Pinjam Buku (Geolocation)**
* **URL:** `http://localhost:3000/api/borrow`
* **Method:** `POST`
* **Headers:**
* `x-user-role: user`
* `x-user-id: 101` (Ganti dengan ID user simulasi)
* **Body (raw JSON):**
```json
{ "bookId": 1, "latitude": -6.2088, "longitude": 106.8456 }
```
* **Catatan: Request ini akan mengurangi stok buku dengan ID 1 dan mencatat koordinat lokasi ke database.**
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 001626" src="https://github.com/user-attachments/assets/8d0c3ae1-b61f-4bf8-ba6b-70c4617cdaf5" />**
**<img width="1920" height="1080" alt="Screenshot 2026-01-31 001610" src="https://github.com/user-attachments/assets/30a9e7ec-4fbe-4157-97e2-efa848895108" />**

## 📸 Screenshot Aplikasi

Berikut adalah hasil tampilan antarmuka aplikasi:

### 1. Halaman Utama (Home)
Tampilan landing page dengan desain premium dan responsif.

<img width="1919" height="946" alt="Screenshot 2026-01-31 210253" src="https://github.com/user-attachments/assets/aec322e9-70c6-4b84-9949-444c68f25cac" />
<img width="1919" height="950" alt="Screenshot 2026-01-31 210310" src="https://github.com/user-attachments/assets/ba88a787-cd29-4e8f-9467-dad6cd2073bb" />

### 2. Halaman Admin (Neumorphism Style)
Dashboard pengelolaan buku dengan fitur CRUD lengkap.

<img width="1919" height="945" alt="Screenshot 2026-01-31 210619" src="https://github.com/user-attachments/assets/d0ecaa71-eb17-46b9-b1bf-992b7881205d" />
<img width="1919" height="940" alt="Screenshot 2026-01-31 210645" src="https://github.com/user-attachments/assets/5ae812ad-abd2-47af-aef2-e5395b29f8f1" />
<img width="1919" height="946" alt="Screenshot 2026-01-31 210744" src="https://github.com/user-attachments/assets/ce6e04a3-77f3-4a26-9971-790d964ef01a" />
<img width="1915" height="936" alt="Screenshot 2026-01-31 210809" src="https://github.com/user-attachments/assets/5548cb3d-ca6a-4da4-a7c7-2b80ede722ff" />
<img width="1917" height="939" alt="Screenshot 2026-01-31 210838" src="https://github.com/user-attachments/assets/f2479dbc-1508-4879-8da0-88c07de75cfc" />
<img width="1919" height="950" alt="Screenshot 2026-01-31 210854" src="https://github.com/user-attachments/assets/0cd85429-1bf1-468e-abf8-ecb48dd2b26c" />
<img width="1919" height="944" alt="Screenshot 2026-01-31 210909" src="https://github.com/user-attachments/assets/e91a8492-6975-4e76-9b2a-7a1ffa87890b" />
<img width="1919" height="946" alt="Screenshot 2026-01-31 210923" src="https://github.com/user-attachments/assets/76206c64-e7ff-4ff2-88c5-269f54f815ff" />

### 3. Halaman User (Gen-Z Style)
Halaman peminjaman buku dengan fitur deteksi lokasi otomatis.

<img width="1919" height="942" alt="Screenshot 2026-01-31 225126" src="https://github.com/user-attachments/assets/65062b0a-cf79-4a23-a789-3a89e8668956" />
<img width="1913" height="937" alt="Screenshot 2026-01-31 210341" src="https://github.com/user-attachments/assets/842c4573-d30c-4f83-b59d-9b5e1dded933" />
<img width="1919" height="946" alt="Screenshot 2026-01-31 210506" src="https://github.com/user-attachments/assets/6b57060a-8edc-4403-9e37-9a56baf7ef47" />
<img width="1919" height="945" alt="Screenshot 2026-01-31 210528" src="https://github.com/user-attachments/assets/2bba44ef-671d-41bf-a1ab-2afa61b91d4e" />
<img width="1919" height="945" alt="Screenshot 2026-01-31 210556" src="https://github.com/user-attachments/assets/4a83c5ab-3818-4468-b64b-5b63ad687c40" />
<img width="1918" height="951" alt="Screenshot 2026-01-31 224802" src="https://github.com/user-attachments/assets/c97feaec-fe86-411c-85c7-6182c7558dba" />
<img width="1919" height="944" alt="Screenshot 2026-01-31 211004" src="https://github.com/user-attachments/assets/19d0d766-753a-445f-bd25-79f28e8f9189" />

### **Tampilan Database Akhir**
<img width="1920" height="1080" alt="Screenshot 2026-01-31 225329" src="https://github.com/user-attachments/assets/955aaf37-4298-4522-8524-6da120075f93" />
<img width="1920" height="1080" alt="Screenshot 2026-01-31 225339" src="https://github.com/user-attachments/assets/d54f84f1-ce0d-442f-a2ec-bd6563cb1921" />
