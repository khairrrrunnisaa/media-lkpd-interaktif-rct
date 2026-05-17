---
sidebar_position: 5
---

# Aktivitas 3 - Research Based Materials

import React, { useState } from 'react';

export const Aktivitas3CodeLab = () => {
  const [tab, setTab] = useState(1);
  const [userCode, setUserCode] = useState("");
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [inputID, setInputID] = useState('');

  const playS = (u) => { new Audio(u).play().catch(()=>{}); };
  const sOpen = "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3";
  const sAlarm = "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3";

  // Fungsi Simulasi untuk Tab 1 (Ketik Bebas)
  const runLiveCode = () => {
    if (userCode.includes("input") && userCode.includes("print")) {
      setTerminalOutput([
        "> Program Berjalan...",
        "Silakan scan kartu Anda (Masukkan ID): ___",
        "[Sistem menunggu input user...]",
        "✅ Kode Berhasil Dieksekusi secara Runtut!"
      ]);
      playS(sOpen);
    } else {
      setTerminalOutput(["> Error: Pastikan kamu menggunakan input() dan print() sesuai arahan guru!"]);
      playS(sWrong);
    }
  };

  // Fungsi Logika untuk Tab 2 (Percabangan)
  const runLogicTest = () => {
    let res = ["--- Sistem Scan Kartu Lab ---"];
    const admin_id = "111";
    const siswa_id = "222";

    if (inputID === admin_id) {
      res.push("AKSES DITERIMA: Selamat datang, Admin. Pintu Terbuka.");
      playS(sOpen);
    } else if (inputID === siswa_id) {
      res.push("AKSES DITERIMA: Selamat datang, Siswa. Pintu Terbuka.");
      playS(sOpen);
    } else {
      res.push("AKSES DITOLAK: ID tidak dikenal. Alarm Berbunyi!");
      playS(sAlarm);
    }
    setTerminalOutput(res);
  };

  const navStyle = (id) => ({
    flex: 1, padding: '12px', cursor: 'pointer', border: 'none',
    backgroundColor: tab === id ? '#2c3e50' : '#eee',
    color: tab === id ? 'white' : '#333', fontWeight: 'bold'
  });

  return (
    <div style={{ padding: '25px', border: '3px solid #2c3e50', borderRadius: '15px', backgroundColor: 'var(--ifm-background-color)' }}>
      <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>🛠️ Lab Keamanan Pintu: Editor & Simulator</h2>

      <div style={{ display: 'flex', gap: '5px', marginBottom: '20px', border: '1px solid #2c3e50', borderRadius: '8px', overflow: 'hidden' }}>
        <button style={navStyle(1)} onClick={() => {setTab(1); setTerminalOutput([]);}}>1. Ketik Kode (AP-06)</button>
        <button style={navStyle(2)} onClick={() => {setTab(2); setTerminalOutput([]);}}>2. Uji Logika (AP-07)</button>
        <button style={navStyle(3)} onClick={() => {setTab(3); setTerminalOutput([]);}}>3. Analisis (AP-08)</button>
      </div>

      {/* TAHAP 1: SISWA MENGETIK SENDIRI (AP-06) */}
      {tab === 1 && (
        <div className="fade-in">
          <h4>⌨️ Latihan Mengetik Kode (Guided)</h4>
          <p>Ikuti instruksi guru untuk mengetikkan kode dasar pembaca kartu di bawah ini:</p>
          <textarea 
            style={{ 
              width: '100%', minHeight: '150px', padding: '15px', backgroundColor: '#1e1e1e', 
              color: '#d4d4d4', fontFamily: 'monospace', borderRadius: '8px', border: '2px solid #2c3e50' 
            }}
            placeholder="# Ketik kodemu di sini sesuai arahan guru..."
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
          />
          <button onClick={runLiveCode} style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
            JALANKAN PROGRAM ▶️
          </button>
          
          <div style={{ marginTop: '15px', backgroundColor: '#000', color: '#00ff00', padding: '10px', borderRadius: '5px', fontFamily: 'monospace', fontSize: '0.9rem' }}>
            {terminalOutput.map((line, i) => <div key={i}>{line}</div>)}
          </div>
        </div>
      )}

      {/* TAHAP 2: PENERAPAN PERCABANGAN (AP-07) */}
      {tab === 2 && (
        <div className="fade-in">
          <h4>🧪 Uji Coba Keamanan (Percabangan)</h4>
          <p>Uji kodemu dengan memasukkan ID: <b>111</b>, <b>222</b>, atau <b>Acak</b>.</p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input 
              type="text" placeholder="Masukkan ID..." 
              style={{ flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              onChange={(e) => setInputID(e.target.value)}
            />
            <button onClick={runLogicTest} style={{ padding: '10px 20px', backgroundColor: '#2c3e50', color: 'white', borderRadius: '5px' }}>RUN TEST</button>
          </div>
          <div style={{ backgroundColor: '#1e1e1e', color: '#00ff00', padding: '15px', borderRadius: '8px', fontFamily: 'monospace' }}>
            {terminalOutput.length > 0 ? terminalOutput.join('\n') : "> Output akan muncul di sini..."}
          </div>
        </div>
      )}

      {/* TAHAP 3: REFLEKSI (AP-08) */}
      {tab === 3 && (
        <div className="fade-in">
          <h4>🧐 Analisis & Kesimpulan</h4>
          <div style={{ backgroundColor: '#fdf2e9', padding: '15px', borderRadius: '10px', borderLeft: '5px solid #e67e22' }}>
            <p><b>Diskusi Kelompok:</b></p>
            <p>1. Kenapa kita butuh <code>elif</code>? Apa bedanya kalau pakai <code>if</code> semua?</p>
            <textarea style={{ width: '100%', padding: '10px', borderRadius: '5px', marginBottom: '15px' }} />
            
            <p>2. Kalau ada 50 siswa mengantre, apakah efisien menekan tombol RUN terus-menerus?</p>
            <textarea style={{ width: '100%', padding: '10px', borderRadius: '5px' }} />
          </div>
        </div>
      )}
    </div>
  );
};

<Aktivitas3CodeLab />

