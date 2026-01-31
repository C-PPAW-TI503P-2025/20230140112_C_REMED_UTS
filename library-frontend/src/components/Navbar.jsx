// src/components/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { FaBookOpen, FaHome, FaUserShield, FaUser } from 'react-icons/fa';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="logo">
        <FaBookOpen size={28} /> GeoLibrary
      </div>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}><FaHome size={18}/> Home</Link>
        <Link to="/borrow" className={isActive('/borrow')}><FaUser size={18}/> Peminjaman</Link>
        <Link to="/admin" className={isActive('/admin')}><FaUserShield size={18}/> Admin Panel</Link>
      </div>
    </nav>
  );
}