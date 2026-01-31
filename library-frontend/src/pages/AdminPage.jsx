// src/pages/AdminPage.jsx
import { useEffect, useState } from 'react';
import apiClient from '../api/client';
import { FaTrash, FaEdit, FaBoxOpen, FaTimes, FaPlus } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', author: '', stock: 5 });
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadBooks(); }, []);

  const loadBooks = async () => {
    try {
      const res = await apiClient.get('/books');
      setBooks(res.data);
    } catch (err) { toast.error("Gagal memuat data"); }
  };

  const handleDelete = async (id) => {
    if(!confirm("Hapus buku ini?")) return;
    try {
      await apiClient.delete(`/books/${id}`, { headers: { 'x-user-role': 'admin' } });
      toast.success("Terhapus"); loadBooks();
    } catch (err) { toast.error("Gagal hapus"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { 'x-user-role': 'admin' } };
      if (editId) {
        await apiClient.put(`/books/${editId}`, formData, config);
        toast.success("Update Berhasil");
        setEditId(null);
      } else {
        await apiClient.post('/books', formData, config);
        toast.success("Buku Ditambahkan");
      }
      setFormData({ title: '', author: '', stock: 5 });
      loadBooks();
    } catch (err) { toast.error("Error"); } finally { setLoading(false); }
  };

  const handleEdit = (book) => {
    setEditId(book.id);
    setFormData({ title: book.title, author: book.author, stock: book.stock });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container">
      <Toaster position="top-right" />
      
      {/* 1. Header Gradient Baru (Lebih Segar) */}
      <div className="header-gradient">
         <div style={{display:'flex', alignItems:'center', gap:'1.5rem'}}>
            <div className="icon-container icon-bg-blue" style={{margin:0, width:'60px', height:'60px'}}>
                <FaBoxOpen size={24}/>
            </div>
            <div>
                <h1 style={{fontSize:'1.8rem', fontWeight:800, color:'#1e293b'}}>Dashboard Admin</h1>
                <p style={{color:'#64748b', fontSize:'0.95rem'}}>Kelola stok buku dan inventaris perpustakaan.</p>
            </div>
         </div>
         <div style={{background:'white', padding:'10px 20px', borderRadius:'15px', fontWeight:'bold', color:'#3b82f6', boxShadow:'var(--shadow-inner)'}}>
            Total Buku: {books.length}
         </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: '1fr 2fr'}}>
        
        {/* PANEL KIRI: Form dengan Aksen Biru */}
        <div className="admin-panel card-accent-blue" style={{height: 'fit-content'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem'}}>
            <h3 style={{color: editId ? '#f59e0b' : '#3b82f6'}}>
              {editId ? 'Edit Data' : 'Tambah Baru'}
            </h3>
            {editId && <button onClick={() => {setEditId(null); setFormData({ title: '', author: '', stock: 5 })}} style={{background:'none', border:'none', cursor:'pointer', color:'#ef4444'}}><FaTimes/> Batal</button>}
          </div>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Judul Buku" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            <input type="text" placeholder="Penulis" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} required />
            <input type="number" placeholder="Stok" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required min="0"/>
            
            <button type="submit" className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>
              {loading ? '...' : (editId ? 'Update Data' : <><FaPlus/> Simpan Data</>)}
            </button>
          </form>
        </div>

        {/* PANEL KANAN: Tabel Lebih Rapi */}
        <div>
           {books.length === 0 ? (
               <div className="admin-panel" style={{textAlign:'center', color:'#94a3b8'}}>Data Kosong</div>
           ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th className="col-id">ID</th>
                  <th className="col-info">INFORMASI BUKU</th>
                  <th className="col-stock">KETERSEDIAAN</th>
                  <th className="col-action">AKSI</th>
                </tr>
              </thead>
              <tbody>
                {books.map(book => (
                  <tr key={book.id}>
                    <td style={{textAlign:'center', color:'#94a3b8', fontWeight:'bold'}}>#{book.id}</td>
                    <td>
                      <div style={{fontWeight:'bold', fontSize:'1rem', color:'#334155'}}>{book.title}</div>
                      <div style={{fontSize:'0.85rem', color:'#94a3b8'}}>{book.author}</div>
                    </td>
                    <td>
                      <span className={`stock-badge ${book.stock === 0 ? 'empty' : ''}`}>
                        {book.stock} Unit Tersedia
                      </span>
                    </td>
                    <td style={{textAlign:'right'}}>
                      <div style={{display:'flex', gap:'8px', justifyContent:'flex-end'}}>
                        <button className="btn" onClick={() => handleEdit(book)} style={{padding:'10px', background:'#eff6ff', color:'#3b82f6'}}>
                          <FaEdit />
                        </button>
                        <button className="btn" onClick={() => handleDelete(book.id)} style={{padding:'10px', background:'#fef2f2', color:'#ef4444'}}>
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
           )}
        </div>
      </div>
    </div>
  );
}