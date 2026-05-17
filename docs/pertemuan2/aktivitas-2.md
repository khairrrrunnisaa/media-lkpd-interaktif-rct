---
sidebar_position: 4
---

# Aktivitas 2 - Classroom Interactions

---
sidebar_position: 2
---

import React, { useState } from 'react';

export const Aktivitas2Analisis = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ input: '', proses: '', output: '' });
  const [simulasi, setSimulasi] = useState(null); // null, 'success', 'fail'

  const playS = (u) => { new Audio(u).play().catch(()=>{}); };
  const sOpen = "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3";
  const sAlarm = "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3";

  const boxStyle = {
    padding: '25px',
    border: '3px solid #3498db',
    borderRadius: '15px',
    backgroundColor: 'var(--ifm-background-color)',
    marginTop: '20px'
  };

  const stageStyle = {
    padding: '15px',
    backgroundColor: '#ebf5fb',
    borderRadius: '10px',
    marginBottom: '15px',
    borderLeft: '5px solid #3498db'
  };

  const handleSimulasi = (type) => {
    if(type === 'valid') {
      setSimulasi('success');
      playS(sOpen);
    } else {
      setSimulasi('fail');
      playS(sAlarm);
    }
  };

  return (
    <div style={boxStyle}>
      <h2 style={{ color: '#3498db', textAlign: 'center' }}>🔐 Aktivitas 2: Membedah Sistem Pintu Lab</h2>
      
      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '10px', marginBottom: '20px', border: '1px dashed #3498db' }}>
        <strong>Skenario Masalah:</strong>
        <p style={{ margin: 0 }}>Laboratorium komputer sekolah memiliki pintu otomatis. Pintu hanya akan terbuka apabila kartu yang ditempelkan terdaftar. Jika tidak, alarm akan berbunyi.</p>
      </div>

      {/* TAHAP ANALISIS IPO */}
      <div style={stageStyle}>
        <h4>📋 Lembar Kerja Bedah Struktur</h4>
        
        <div style={{ marginBottom: '15px' }}>
          <label><b>1. Input:</b> Apa yang diberikan pengguna?</label>
          <textarea 
            style={{ width: '100%', padding: '10px', marginTop: '5px' }} 
            placeholder="Contoh: ID Kartu..."
            onChange={(e) => setData({...data, input: e.target.value})}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label><b>2. Proses:</b> Apa yang harus diperiksa sistem?</label>
          <textarea 
            style={{ width: '100%', padding: '10px', marginTop: '5px' }} 
            placeholder="Contoh: Memeriksa apakah ID terdaftar di database..."
            onChange={(e) => setData({...data, proses: e.target.value})}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label><b>3. Output:</b> Apa reaksi yang muncul?</label>
          <textarea 
            style={{ width: '100%', padding: '10px', marginTop: '5px' }} 
            placeholder="Contoh: Pintu terbuka atau Alarm berbunyi..."
            onChange={(e) => setData({...data, output: e.target.value})}
          />
        </div>
      </div>

      {/* TAHAP SIMULASI LOGIKA */}
      <div style={{ ...stageStyle, backgroundColor: '#f4f6f7', borderLeft: '5px solid #2c3e50' }}>
        <h4>⚡ Test Logika Analisismu</h4>
        <p>Buktikan hasil analisismu dengan menjalankan simulasi akses di bawah ini:</p>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button 
            onClick={() => handleSimulasi('valid')}
            style={{ backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}
          >
            Tempelkan Kartu Terdaftar
          </button>
          <button 
            onClick={() => handleSimulasi('invalid')}
            style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}
          >
            Tempelkan Kartu Asing
          </button>
        </div>

        {simulasi === 'success' && (
          <div style={{ marginTop: '15px', textAlign: 'center', color: '#27ae60', fontWeight: 'bold' }}>
            🔓 AKSES DITERIMA: Pintu Terbuka Otomatis!
          </div>
        )}
        {simulasi === 'fail' && (
          <div style={{ marginTop: '15px', textAlign: 'center', color: '#e74c3c', fontWeight: 'bold' }}>
            🚨 AKSES DITOLAK: Alarm Berbunyi (Wiuu-Wiuu)!
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', fontSize: '0.9rem', color: '#7f8c8d', fontStyle: 'italic', textAlign: 'center' }}>
        "Ingat: Perintah 'Buka Pintu' baru bisa dieksekusi setelah proses pemeriksaan ID selesai!"
      </div>
    </div>
  );
};

<Aktivitas2Analisis />