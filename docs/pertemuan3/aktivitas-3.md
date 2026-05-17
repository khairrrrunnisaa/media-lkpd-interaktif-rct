---
sidebar_position: 5
---

# Aktivitas 3 - Research Based Materials

import React, { useState } from 'react';

export const BuktiSistemLini = () => {
  const [outputVisible, setOutputVisible] = useState(false);
  const [argumen, setArgumen] = useState('');
  const [isDone, setIsDone] = useState(false);

  const jalankanUji = () => {
    setOutputVisible(true);
    new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3').play();
  };

  const verifikasiBukti = () => {
    if (argumen.toLowerCase().includes('reject') || argumen.toLowerCase().includes('kurang')) {
      setIsDone(true);
      new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3').play();
    } else {
      alert("Argumenmu kurang kuat. Perhatikan apa yang terjadi jika kapasitor kurang dari 12!");
    }
  };

  return (
    <div style={{ padding: '25px', border: '3px solid #8e44ad', borderRadius: '15px', backgroundColor: '#fdfaff' }}>
      <h3 style={{ color: '#8e44ad' }}>📋 Audit Bukti: Apakah Sistem Sudah Sesuai SOP?</h3>
      <p><strong>SOP Industri:</strong> Mainboard dengan kapasitor kurang dari 12 <strong>WAJIB</strong> memunculkan notifikasi <code>'REJECT'</code>.</p>
      
      <div style={{ backgroundColor: '#2d3436', padding: '15px', borderRadius: '8px', color: '#ecf0f1', fontFamily: 'monospace', marginBottom: '15px' }}>
        <div>kapasitor = 10 # Data dari sensor</div>
        <div>if kapasitor == 12:</div>
        <div style={{ paddingLeft: '20px' }}>print("Lolos Inspeksi")</div>
      </div>

      <button 
        onClick={jalankanUji}
        style={{ backgroundColor: '#8e44ad', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        Klik untuk Jalankan Program & Lihat Output
      </button>

      {outputVisible && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#000', color: '#00ff00', borderRadius: '5px', fontFamily: 'Courier New' }}>
          &gt; Running inspection... <br />
          &gt; (Tidak ada output yang muncul) <br />
          &gt; _
        </div>
      )}

      {outputVisible && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>Buktikan!</strong> Mengapa output di atas dianggap gagal memenuhi standar industri?</p>
          <textarea 
            placeholder="Tuliskan argumen logismu di sini..."
            style={{ width: '100%', height: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
            value={argumen}
            onChange={(e) => setArgumen(e.target.value)}
          />
          <button 
            onClick={verifikasiBukti}
            style={{ marginTop: '10px', backgroundColor: '	#051239', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Kirim Bukti Audit
          </button>
        </div>
      )}

      {isDone && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ffffff', borderLeft: '5px solid #8e44ad', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <strong>🎉 Pembuktian Berhasil!</strong>
          <p style={{ margin: 0 }}>Argumenmu logis. Program ini gagal karena tidak memiliki instruksi <code>else</code> untuk menangani kondisi "Reject". Akibatnya, lini produksi tetap berjalan tanpa peringatan meskipun komponen cacat.</p>
        </div>
      )}
    </div>
  );
};

<BuktiSistemLini />

