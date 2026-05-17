import React, { useState, useEffect } from 'react';

export const IdentitasSiswa = () => {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');

  const simpanIdentitas = () => {
    localStorage.setItem('siswa_nama', nama);
    localStorage.setItem('siswa_kelas', kelas);
    alert(`Selamat belajar, ${nama}! Identitasmu sudah tersimpan.`);
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f2f5', borderRadius: '10px', marginBottom: '20px' }}>
      <h4>👤 Identitas Siswa</h4>
      <input 
        placeholder="Nama Lengkap" 
        onChange={(e) => setNama(e.target.value)} 
        style={{ marginRight: '10px', padding: '5px' }}
      />
      <input 
        placeholder="Kelas" 
        onChange={(e) => setKelas(e.target.value)} 
        style={{ marginRight: '10px', padding: '5px' }}
      />
      <button onClick={simpanIdentitas} style={{ backgroundColor: '#25c2a0', color: '#fff', border: 'none', padding: '5px 15px', borderRadius: '5px' }}>
        Mulai Belajar
      </button>
    </div>
  );
};
