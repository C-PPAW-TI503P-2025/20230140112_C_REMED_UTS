// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookReader, FaLaptopCode, FaRocket } from 'react-icons/fa';

export default function Home() {
  return (
    <div>
      {/* Hero Section dengan Background Asli */}
      <div className="hero-section">
        <div className="container">
          <h1 className="hero-title">
            Jelajahi Dunia Pengetahuan <br />
            Tanpa <span className="gradient-text">Batas Ruang</span>
          </h1>
          
          <p className="hero-subtitle">
            Platform perpustakaan digital modern dengan teknologi Geolocation. 
            Pinjam buku fisik dari mana saja, cek stok secara <em>real-time</em>, 
            dan nikmati kemudahan akses literasi di genggaman Anda.
          </p>
          
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center'}}>
            <Link to="/borrow">
              <button className="btn btn-primary" style={{padding: '16px 36px', fontSize: '1.1rem'}}>
                Cari Buku <FaArrowRight />
              </button>
            </Link>
            <Link to="/admin">
              <button className="btn btn-hero-outline" style={{padding: '16px 36px', fontSize: '1.1rem'}}>
                Login Staff
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid (Neumorphism Style) */}
      <div className="container" style={{paddingBottom: '5rem'}}>
        <div className="features-grid">
          
          {/* Card 1 */}
          <div className="feature-card">
            <div className="feature-icon icon-blue">
              <FaBookReader />
            </div>
            <h3 className="feature-title">Koleksi Terlengkap</h3>
            <p className="feature-desc">
              Akses ribuan judul buku teknik, kedokteran, dan sastra dari penerbit ternama dunia.
            </p>
          </div>

          {/* Card 2 */}
          <div className="feature-card">
            <div className="feature-icon icon-cyan">
              <FaLaptopCode />
            </div>
            <h3 className="feature-title">Smart Inventory</h3>
            <p className="feature-desc">
              Sistem pelacakan stok otomatis memastikan buku yang Anda cari benar-benar tersedia.
            </p>
          </div>

          {/* Card 3 */}
          <div className="feature-card">
            <div className="feature-icon icon-teal">
              <FaRocket />
            </div>
            <h3 className="feature-title">Akses Cepat</h3>
            <p className="feature-desc">
              Verifikasi lokasi otomatis mempercepat proses peminjaman tanpa antrean manual.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}