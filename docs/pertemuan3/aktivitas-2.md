---
sidebar_position: 4
---

# Aktivitas 2 - Classroom Interactions
import React, { useState } from 'react';

export const Aktivitas2TigaTab = () => {
  const [tab, setTab] = useState(1);
  const [kodeSiswa, setKodeSiswa] = useState("");
  const [kodeTeman, setKodeTeman] = useState("");
  const [terminal, setTerminal] = useState([]);
  const [isError, setIsError] = useState(false);
  const [laporan, setLaporan] = useState('');

  const playS = (u) => { new Audio(u).play().catch(()=>{}); };
  const sSuccess = "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3";
  const sError = "https://assets.mixkit.co/active_storage/sfx/1150/1150-preview.mp3";

  // Fungsi Eksekusi Utama
  const eksekusi = (kode) => {
    let logs = ["> Memulai proses inspeksi..."];
    let error = false;

    if (!kode.includes(":") || !kode.includes("  ")) {
      logs.push("❌ SyntaxError: Periksa titik dua (:) dan Indentasi!");
      error = true;
    } else if (!kode.includes("15") && !kode.includes("16")) {
      logs.push("❌ LogicError: Program harus memproses 15 mainboard!");
      error = true;
    } else if (!kode.includes("and")) {
      logs.push("❌ LogicError: Operator 'and' belum digunakan!");
      error = true;
    }

    if (error) {
      setIsError(true);
      playS(sError);
      logs.push("> Eksekusi gagal.");
    } else {
      setIsError(false);
      playS(sSuccess);
      logs.push("✅ Program Berhasil Berjalan!");
      logs.push("-------------------------------");
      logs.push("Input: Kapasitor=12, Suhu=75");
      logs.push("Output: Mainboard LOLOS QC");
      logs.push("-------------------------------");
      logs.push("> Status: 15 Batch Terproses.");
    }
    setTerminal(logs);
  };

  const card = { padding:'25px', border:'3px solid #2980b9', borderRadius:'15px', backgroundColor:'var(--ifm-background-color)' };
  const navBtn = (id) => ({ flex:1, padding:'12px', cursor:'pointer', border:'none', backgroundColor: tab===id ? '#2980b9':'#eee', color: tab===id ? 'white':'#333', fontWeight:'bold', fontSize:'0.8rem' });
  const editor = { width:'100%', minHeight:'180px', padding:'15px', backgroundColor:'#1e1e1e', color:'#d4d4d4', fontFamily:'monospace', borderRadius:'8px', border:'2px solid #2980b9' };

  return (
    <div style={card}>
      <h2 style={{color:'#2980b9', textAlign:'center'}}>🛠️ Lab Inspeksi: Editor & Auditor</h2>
      
      {/* Navigasi 3 Tab */}
      <div style={{display:'flex', gap:'5px', marginBottom:'20px', borderRadius:'8px', overflow:'hidden', border:'1px solid #2980b9'}}>
        <button style={navBtn(1)} onClick={()=>setTab(1)}>1. Kode Saya (AP-09)</button>
        <button style={navBtn(2)} onClick={()=>setTab(2)}>2. Uji Kode Teman (AP-11)</button>
        <button style={navBtn(3)} onClick={()=>setTab(3)}>3. Laporan Audit (AP-10)</button>
      </div>

      {/* TAB 1: KARYA MANDIRI */}
      {tab === 1 && (
        <div className="fade-in">
          <h4>⌨️ Ruang Kerja Mandiri</h4>
          <p>Tuliskan keseluruhan kode program inspeksi 15 mainboard milikmu.</p>
          <textarea style={editor} value={kodeSiswa} onChange={(e)=>setKodeSiswa(e.target.value)} placeholder="# Ketik kodinganmu di sini..." />
          <button onClick={()=>eksekusi(kodeSiswa)} style={{marginTop:'10px', width:'100%', padding:'10px', backgroundColor:'#2ecc71', color:'white', border:'none', borderRadius:'5px', fontWeight:'bold', cursor:'pointer'}}>UJI KODE SAYA ▶️</button>
        </div>
      )}

      {/* TAB 2: PENGUJIAN KODE TEMAN */}
      {tab === 2 && (
        <div className="fade-in">
          <h4>🧪 Simulator Pengujian Kode Teman</h4>
          <p>Copy-paste kode milik temanmu di sini untuk menguji apakah programnya error atau memiliki celah logika.</p>
          <textarea style={{...editor, border:'2px solid #f39c12'}} value={kodeTeman} onChange={(e)=>setKodeTeman(e.target.value)} placeholder="# Tempel kode temanmu di sini..." />
          <button onClick={()=>eksekusi(kodeTeman)} style={{marginTop:'10px', width:'100%', padding:'10px', backgroundColor:'#f39c12', color:'white', border:'none', borderRadius:'5px', fontWeight:'bold', cursor:'pointer'}}>RUN KODE TEMAN ⚡</button>
        </div>
      )}

      {/* TAB 3: EVALUASI & AUDIT */}
      {tab === 3 && (
        <div className="fade-in">
          <h4>🔍 Hasil Audit Keamanan Produk</h4>
          <p>Setelah menguji di Tab 2, apakah kode temanmu aman? Tuliskan bukti celah logika yang kamu temukan.</p>
          <textarea style={{width:'100%', minHeight:'120px', padding:'10px', borderRadius:'8px'}} placeholder="Contoh: Kode teman saya meloloskan suhu 81 karena salah operator..." onChange={(e)=>setLaporan(e.target.value)} />
          <div style={{marginTop:'15px', padding:'10px', backgroundColor:'#e8f4fd', borderRadius:'8px', fontSize:'0.85rem'}}>
             💡 <b>Target Audit:</b> Pastikan program memberikan output yang sesuai dengan tujuan keamanan pabrik.
          </div>
        </div>
      )}

      {/* TERMINAL OUTPUT (Muncul untuk Tab 1 dan 2) */}
      {(tab === 1 || tab === 2) && (
        <div style={{ marginTop: '20px', backgroundColor: '#000', color: isError ? '#ff4757' : '#00ff00', padding: '15px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px' }}>
          {terminal.length > 0 ? terminal.map((line, i) => <div key={i}>{line}</div>) : "> Menunggu eksekusi..."}
        </div>
      )}
    </div>
  );
};

<Aktivitas2TigaTab />