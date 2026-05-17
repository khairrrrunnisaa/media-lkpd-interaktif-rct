import React, { useState } from 'react';

export const IdentitasSiswa = () => {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');

  const simpan = () => {
    if(!nama || !kelas) return alert("Isi nama dan kelas dulu ya!");
    localStorage.setItem('siswa_nama', nama);
    localStorage.setItem('siswa_kelas', kelas);
    alert(`Profil tersimpan: ${nama} (${kelas})`);
  };

  return (
    <div style={{ padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '10px', border: '2px solid #2196f3' }}>
      <h3>📝 Daftar Hadir & Identitas</h3>
      <input placeholder="Nama Lengkap" onChange={(e)=>setNama(e.target.value)} style={{marginRight:'10px', padding:'8px'}} />
      <input placeholder="Kelas" onChange={(e)=>setKelas(e.target.value)} style={{marginRight:'10px', padding:'8px'}} />
      <button onClick={simpan} style={{backgroundColor:'#2196f3', color:'#fff', border:'none', padding:'8px 20px', borderRadius:'5px', cursor:'pointer'}}>Mulai Mengerjakan</button>
    </div>
  );
};

<IdentitasSiswa />