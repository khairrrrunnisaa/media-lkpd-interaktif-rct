---
sidebar_position: 3
---

# Aktivitas 1 - Conceptual Focus

import React, { useState } from 'react';

export const Aktivitas5Analisis = () => {
  const [analisis, setAnalisis] = useState('');
  const [isSent, setIsSent] = useState(false);

  // Link Gambar Ilustrasi (Bisa kamu ganti dengan link gambar aslimu)
  // Ilustrasi sebaiknya menunjukkan: Orang bawa tiket, tapi ditolak karena rating film 17+
  const imageLink = "https://img.freepik.com/free-vector/cinema-concept-illustration_114360-12497.jpg";

  const cardStyle = {
    padding: '30px',
    border: '3px solid #9b59b6',
    borderRadius: '20px',
    backgroundColor: 'var(--ifm-background-color)',
    marginTop: '20px',
    textAlign: 'center'
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: '#9b59b6' }}>📽️ Aktivitas 5: Analisis Logika Keamanan</h2>
      <p style={{ fontStyle: 'italic' }}>Amati ilustrasi di bawah ini dan kembangkan pemahamanmu!</p>

      {/* 1. AREA ILUSTRASI GAMBAR */}
      <div style={{ marginBottom: '20px' }}>
        <img 
          src={imageLink} 
          alt="Ilustrasi Tiket Bioskop" 
          style={{ width: '100%', maxWidth: '500px', borderRadius: '15px', border: '1px solid #ddd' }} 
        />
        <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#666', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '8px' }}>
          <strong>Studi Kasus:</strong> "Seorang penonton memiliki tiket film 'Horor Berdarah (Rating 17+)', namun petugas melarangnya masuk setelah mengecek kartu identitasnya."
        </div>
      </div>

      {/* 2. AREA ANALISIS SISWA */}
      <div style={{ textAlign: 'left', padding: '20px', backgroundColor: '#f4f0f7', borderRadius: '10px' }}>
        <h4>✍️ Hasil Analisis Kelompok</h4>
        <p>Berdasarkan gambar, menurutmu bagaimana <b>logika kerja</b> sistem keamanan pintu bioskop tersebut? Variabel apa saja yang dicek oleh sistem?</p>
        
        <textarea 
          style={{ 
            width: '100%', 
            minHeight: '150px', 
            padding: '15px', 
            borderRadius: '10px', 
            border: '1px solid #9b59b6',
            fontFamily: 'inherit'
          }}
          placeholder="Tuliskan analisis alur 'Jika-Maka' versi kelompokmu di sini..."
          value={analisis}
          onChange={(e) => setAnalisis(e.target.value)}
        />

        <button 
          onClick={() => setIsSent(true)}
          style={{ 
            marginTop: '15px', 
            backgroundColor: '#9b59b6', 
            color: 'white', 
            border: 'none', 
            padding: '12px 25px', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            width: '100%'
          }}
        >
          Kirim Hasil Analisis
        </button>

        {isSent && (
          <div style={{ 
            marginTop: '20px', 
            padding: '15px', 
            backgroundColor: '#d4edda', 
            color: '#155724', 
            borderRadius: '8px',
            borderLeft: '5px solid #28a745'
          }}>
            <strong>✅ Analisis Terkirim!</strong>
            <p style={{ marginBottom: '0', fontSize: '0.9rem' }}>
              Bagus! Kamu sudah memahami bahwa pintu tidak hanya butuh tiket, tapi juga butuh "syarat tambahan" (usia). Ini adalah konsep dasar <b>Struktur Percabangan</b>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

<Aktivitas5Analisis />