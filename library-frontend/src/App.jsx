// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UserPage from './pages/UserPage';
import AdminPage from './pages/AdminPage';
import Home from './pages/Home'; // <--- PENTING: Import dari file terpisah

function App() {
  return (
    <Router>
      <Navbar />
      {/* Container utama konten */}
      <div className="content"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/borrow" element={<UserPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;