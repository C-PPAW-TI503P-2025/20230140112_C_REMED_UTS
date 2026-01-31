import { useState, useEffect } from 'react';
import apiClient from '../api/client';
import { FaSignOutAlt, FaSearch, FaMapMarkedAlt, FaLocationArrow } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';

export default function UserPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(localStorage.getItem('simulated_user_id') || '');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('simulated_user_id'));
  const [searchTerm, setSearchTerm] = useState('');
  
  // STATE BARU: Untuk menyimpan koordinat user
  const [userLocation, setUserLocation] = useState(null); 
  const [locationError, setLocationError] = useState('');

  useEffect(() => { 
    if (isLoggedIn) {
        fetchBooks();
        detectLocation(); // Deteksi lokasi otomatis saat login
    }
  }, [isLoggedIn]);

  const fetchBooks = async () => {
    try { const res = await apiClient.get('/books'); setBooks(res.data); } catch (err) {}
  };

  // FUNGSI BARU: Deteksi Lokasi
  const detectLocation = () => {
    if (!navigator.geolocation) {
        setLocationError('GPS tidak didukung browser ini.');
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (position) => {
            setUserLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude
            });
            setLocationError('');
        },
        (err) => {
            setLocationError('Gagal mendeteksi lokasi. Pastikan GPS aktif!');
            toast.error("Aktifkan izin lokasi browser!");
        }
    );
  };

  const handleLogin = (e) => {
    e.preventDefault(); if(!userId) return; localStorage.setItem('simulated_user_id', userId); setIsLoggedIn(true);
  };

  const handleBorrow = (bookId, title) => {
    // Validasi: Lokasi harus ada dulu sebelum pinjam
    if (!userLocation) {
        detectLocation(); // Coba deteksi lagi
        return toast.error("📍 Tunggu sebentar, sedang mencari lokasi...");
    }
    
    setLoading(true);
    const tId = toast.loading('Memproses peminjaman...');
    
    // Gunakan lokasi yang sudah tersimpan di state
    setTimeout(async () => {
        try {
            await apiClient.post('/borrow', { 
                bookId, 
                latitude: userLocation.lat, 
                longitude: userLocation.lng 
            }, { headers: { 'x-user-role': 'user', 'x-user-id': userId } });
            
            toast.success(`📚 Berhasil pinjam: ${title}`, {id: tId, icon: '🎉'}); 
            fetchBooks();
        } catch (e) { 
            toast.error(e.response?.data?.msg || "Gagal meminjam", {id: tId}); 
        } finally { 
            setLoading(false); 
        }
    }, 1000);
  };

  const getCoverStyle = (id) => {
    const gradients = ['bg-gradient-1', 'bg-gradient-2', 'bg-gradient-3', 'bg-gradient-4'];
    const emojis = ['⚡', '🔥', '✨', '🚀', '💡', '🎨'];
    return { bg: gradients[id % gradients.length], emoji: emojis[id % emojis.length] };
  };

  // --- HALAMAN LOGIN ---
  if (!isLoggedIn) return (
      <div className="gen-z-bg" style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
        <Toaster/>
        <div className="glass-card" style={{width:'400px', textAlign:'center', padding:'3rem'}}>
          <div style={{fontSize:'4rem', marginBottom:'1rem'}}>👋</div>
          <h1 style={{fontSize:'2rem', fontWeight:'800', marginBottom:'0.5rem', color:'#333'}}>Hola, Human!</h1>
          <p style={{color:'#666', marginBottom:'2rem'}}>Siapa nama (ID) kamu?</p>
          <form onSubmit={handleLogin}>
            <input type="text" placeholder="Ketik ID kamu disini..." value={userId} onChange={e=>setUserId(e.target.value)} 
                style={{textAlign:'center', background:'rgba(255,255,255,0.8)', border:'none', fontSize:'1.1rem'}}/>
            <button className="btn-pop" style={{background:'#2d3748', color:'white', marginTop:'1rem'}}>LET'S GO 🚀</button>
          </form>
        </div>
      </div>
  );

  const filteredBooks = books.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="gen-z-bg">
      <div className="page-container" style={{position:'relative', zIndex:2}}>
        <Toaster position="bottom-center" toastOptions={{style:{borderRadius:'20px', background:'#333', color:'#fff'}}} />
        
        {/* HEADER USER */}
        <div style={{marginBottom:'2rem', paddingTop:'2rem', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'20px'}}>
          <div>
            <p style={{fontSize:'1.1rem', color:'#4b5563', fontWeight:'600', marginBottom:'0.5rem'}}>✨ Happy Reading,</p>
            <h1 className="big-greeting">{userId} <span style={{fontSize:'2rem', verticalAlign:'middle', background:'white', borderRadius:'50%', padding:'5px 10px'}}>😎</span></h1>
          </div>
          <button onClick={() => {localStorage.removeItem('simulated_user_id'); setIsLoggedIn(false)}} className="btn-pop" style={{width:'auto', background:'white', color:'#ef4444', border:'2px solid #ef4444'}}><FaSignOutAlt /> Bye-bye</button>
        </div>

        {/* --- FITUR BARU: DISPLAY LOKASI --- */}
        <div className="glass-card" style={{marginBottom:'3rem', padding:'1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(255,255,255,0.6)'}}>
            <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
                <div className="icon-bg-blue" style={{width:'50px', height:'50px', fontSize:'1.5rem'}}>
                    <FaMapMarkedAlt />
                </div>
                <div>
                    <h4 style={{margin:0, color:'#2d3748', fontSize:'1.1rem'}}>Posisi Kamu Saat Ini</h4>
                    {userLocation ? (
                        <p style={{margin:0, color:'#059669', fontWeight:'bold', fontSize:'0.9rem', marginTop:'5px'}}>
                           📍 {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                        </p>
                    ) : (
                        <p style={{margin:0, color:'#ef4444', fontSize:'0.9rem', marginTop:'5px'}}>
                           {locationError || 'Mencari sinyal GPS...'}
                        </p>
                    )}
                </div>
            </div>
            {!userLocation && (
                <button onClick={detectLocation} className="btn-pop" style={{width:'auto', fontSize:'0.8rem', background:'#3b82f6', color:'white'}}>
                    <FaLocationArrow /> Cek Lokasi
                </button>
            )}
        </div>

        {/* SEARCH BAR */}
        <div style={{marginBottom:'3rem', position:'relative'}}>
            <FaSearch style={{position:'absolute', left:'20px', top:'50%', transform:'translateY(-50%)', color:'#a0aec0'}} />
            <input type="text" placeholder="Cari buku apa hari ini? (Contoh: React, Design...)" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                style={{paddingLeft:'50px', background:'rgba(255,255,255,0.6)', backdropFilter:'blur(10px)', border:'2px solid white', borderRadius:'25px'}}/>
        </div>

        {/* GRID BUKU */}
        <div className="grid">
          {filteredBooks.map((book) => {
              const style = getCoverStyle(book.id);
              return (
                <div key={book.id} className="glass-card">
                  <div className={`book-cover-art ${style.bg}`}>
                    {style.emoji}
                    <div style={{position:'absolute', top:'10px', right:'10px', background:'rgba(0,0,0,0.6)', padding:'5px 12px', borderRadius:'15px', fontSize:'0.75rem', fontWeight:'bold', backdropFilter:'blur(4px)'}}>{book.stock} Left</div>
                  </div>
                  <div style={{marginBottom:'1.5rem'}}>
                    <h3 style={{fontSize:'1.25rem', fontWeight:'800', marginBottom:'0.25rem', lineHeight:'1.2'}}>{book.title}</h3>
                    <p style={{fontSize:'0.9rem', color:'#555', fontStyle:'italic'}}>by {book.author}</p>
                  </div>
                  {book.stock > 0 ? (
                    <button className="btn-pop" onClick={() => handleBorrow(book.id, book.title)} disabled={loading} style={{background:'#2d3748', color:'white', boxShadow:'0 4px 15px rgba(45, 55, 72, 0.3)'}}>{loading ? 'Wait...' : 'Get It Now 🔥'}</button>
                  ) : (
                    <button className="btn-pop" disabled style={{background:'#cbd5e1', color:'#fff', cursor:'not-allowed'}}>Sold Out 😭</button>
                  )}
                </div>
              )
          })}
        </div>
      </div>
    </div>
  );
}