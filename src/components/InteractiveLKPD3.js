import React, { useState, useEffect } from 'react';

export default function InteractiveLKPD3() {
  // ==========================================
  // 1. INITIAL STATE & STORAGE MANAGEMENT
  // ==========================================
  const [kelompok, setKelompok] = useState({ namaTim: '', kelas: '' });
  
  // State Pengujian 1: Tempat Menginput Kode Program Python Kelompok
  const [kodeProgram, setKodeProgram] = useState('');

  // State Pengujian 2: Tabel Hasil Pembuktian 5 Hipotesis (Langkah Uji & Hasil Didapatkan)
  const [uji1, setUji1] = useState({ langkah: '', hasil: '' });
  const [uji2, setUji2] = useState({ langkah: '', hasil: '' });
  const [uji3, setUji3] = useState({ langkah: '', hasil: '' });
  const [uji4, setUji4] = useState({ langkah: '', hasil: '' });
  const [uji5, setUji5] = useState({ langkah: '', hasil: '' });

  // State Rubrik Presentasi Komunikatif
  const [presentasi, setPresentasi] = useState({ analogi: '', operator: '', temuanError: '' });

  // Lifecycle: Ambil Data Otomatis saat Halaman Di-refresh / Dibuka Kembali
  useEffect(() => {
    const savedKelompok = localStorage.getItem('act3_kelompok');
    const savedKode = localStorage.getItem('act3_kode');
    const savedU1 = localStorage.getItem('act3_u1');
    const savedU2 = localStorage.getItem('act3_u2');
    const savedU3 = localStorage.getItem('act3_u3');
    const savedU4 = localStorage.getItem('act3_u4');
    const savedU5 = localStorage.getItem('act3_u5');
    const savedPres = localStorage.getItem('act3_pres');

    if (savedKelompok) setKelompok(JSON.parse(savedKelompok));
    if (savedKode) setKodeProgram(savedKode);
    if (savedU1) setUji1(JSON.parse(savedU1));
    if (savedU2) setUji2(JSON.parse(savedU2));
    if (savedU3) setUji3(JSON.parse(savedU3));
    if (savedU4) setUji4(JSON.parse(savedU4));
    if (savedU5) setUji5(JSON.parse(savedU5));
    if (savedPres) setPresentasi(JSON.parse(savedPres));
  }, []);

  // Fungsi Pembantu Penyimpanan Otomatis (Auto-Save per Input Field)
  const autoSave = (key, data) => {
    localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
  };

  const handleKelompokChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...kelompok, [name]: value };
    setKelompok(updated);
    autoSave('act3_kelompok', updated);
  };

  const handleKodeChange = (e) => {
    setKodeProgram(e.target.value);
    autoSave('act3_kode', e.target.value);
    
    // Trik auto-resize instan di layar monitor web
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  const handleUjiChange = (id, field, value, e) => {
    if (e && e.target) {
      e.target.style.height = "auto";
      e.target.style.height = e.target.scrollHeight + "px";
    }

    if (id === 1) { const u = { ...uji1, [field]: value }; setUji1(u); autoSave('act3_u1', u); }
    if (id === 2) { const u = { ...uji2, [field]: value }; setUji2(u); autoSave('act3_u2', u); }
    if (id === 3) { const u = { ...uji3, [field]: value }; setUji3(u); autoSave('act3_u3', u); }
    if (id === 4) { const u = { ...uji4, [field]: value }; setUji4(u); autoSave('act3_u4', u); }
    if (id === 5) { const u = { ...uji5, [field]: value }; setUji5(u); autoSave('act3_u5', u); }
  };

  const handlePresentasiChange = (field, value, e) => {
    if (e && e.target) {
      e.target.style.height = "auto";
      e.target.style.height = e.target.scrollHeight + "px";
    }

    const u = { ...presentasi, [field]: value };
    setPresentasi(u);
    autoSave('act3_pres', u);
  };

  // ==========================================
  // 2. DOUBLE-ACTION: DOWNLOAD & UPLOAD DRIVE
  // ==========================================
  const handleCetakDanKirim = async () => {
    const tombol = document.querySelector('.tombol-submit-lkpd3');
    const teksAsli = tombol.innerHTML;
    tombol.innerHTML = "⏳ Mengunggah Berkas Fisik ke Drive Guru...";
    tombol.disabled = true;

    // --- 🚀 [Mekanisme Tukar DOM]: Ambil Semua Elemen Web vs PDF ---
    const semuaInputWeb = document.querySelectorAll('.input-web-lkpd3');
    const semuaTeksPdf = document.querySelectorAll('.teks-pdf-lkpd3');
    const semuaTextareaWeb = document.querySelectorAll('.textarea-web-lkpd3');
    const semuaTextareaPdf = document.querySelectorAll('.textarea-pdf-lkpd3');

    // Sembunyikan elemen input/textarea kaku, munculkan teks elastis di PDF
    semuaInputWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTeksPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));
    semuaTextareaWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTextareaPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));

    const namaFile = `LKPD3_Eksperimen_Kelas_${kelompok.kelas || 'Kosong'}_Kelompok_${kelompok.namaTim || 'TanpaNama'}.pdf`;
    const jembatanAppsScriptURL = "https://script.google.com/macros/s/AKfycbyTg4dfr9x_gcEkmiKElgQe_2sHRgtaR9DcIWjhKlObI_F5X8-hywhyKcLbTshgzod8TA/exec";

    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById('printable-area-lkpd3');

    const opsiCetak = {
      margin:       [12, 12, 12, 12],
      filename:     namaFile,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        logging: false,
        windowWidth: 1200 
       },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' },
      // Menghindari pemotongan paksa satu blok komponen di tengah halaman PDF
      pagebreak:    { mode: ['css', 'legacy'], avoid: ['.box-form-identitas', '.box-interaktif-feedback', '.blok-soal-interaktif'] }
    };

    html2pdf().set(opsiCetak).from(element).outputPdf('datauristring').then(async (pdfDataUri) => {
      const base64Clean = pdfDataUri.split(',')[1];

      const payload = {
        namaTim: kelompok.namaTim,
        kelas: kelompok.kelas,
        filename: namaFile,
        pdfBase64: base64Clean
      };

      try {
        await fetch(jembatanAppsScriptURL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        console.log("File PDF Kelompok Berhasil Disimpan ke Google Drive!");
      } catch (error) {
        console.error("Gagal Mengirim data ke Google Drive: ", error);
      }

      html2pdf().set(opsiCetak).from(element).save().then(() => {
        // --- 🔄 [Reset DOM]: Kembalikan Komponen Web Interaktif ---
        semuaInputWeb.forEach(el => el.style.setProperty('display', 'block', 'important'));
        semuaTeksPdf.forEach(el => el.style.setProperty('none', 'important'));
        semuaTextareaWeb.forEach(el => el.style.setProperty('display', 'block', 'important'));
        semuaTextareaPdf.forEach(el => el.style.setProperty('none', 'important'));

        tombol.innerHTML = teksAsli;
        tombol.disabled = false;
      });
    });
  };

  // ==========================================
  // 3. STYLE DEFINITIONS (UNIFIED & HARMONIZED)
  // ==========================================
  const styles = {
    container: {
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#f8fafc',
      padding: '20px',
      color: '#334155',
    },
    printableArea: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '35px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
      maxWidth: '1000px',
      margin: '0 auto',
      border: '1px solid #e2e8f0',
    },
    headerBox: {
      textAlign: 'center',
      marginBottom: '30px',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
      padding: '30px 20px',
      borderRadius: '12px',
      color: '#ffffff',
    },
    badgeAktivitas: {
      backgroundColor: '#f59e0b',
      color: '#ffffff',
      padding: '6px 16px',
      borderRadius: '999px',
      fontSize: '0.85rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      display: 'inline-block',
      marginBottom: '15px',
      boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)',
    },
    h2: { margin: '0 0 10px 0', fontSize: '1.8rem', fontWeight: '800', letterSpacing: '0.5px' },
    h3: { margin: '0 0 15px 0', fontSize: '1.25rem', fontWeight: '400', color: '#bfdbfe' },
    keteranganModul: { margin: 0, fontSize: '0.95rem', backgroundColor: 'rgba(255,255,255,0.15)', padding: '10px 20px', borderRadius: '8px', display: 'inline-block' },
    dividerLine: { background: 'linear-gradient(to right, #f59e0b, #3b82f6)', height: '4px', borderRadius: '2px', width: '100%', marginTop: '15px' },
    
    // Form Identitas
    boxForm: {
      backgroundColor: '#f1f5f9',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '25px',
      border: '1px solid #cbd5e1',
      pageBreakInside: 'avoid',
      breakInside: 'avoid'
    },
    subSeksiJudul: { fontSize: '1.15rem', fontWeight: '700', color: '#1e3a8a', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' },
    barisFlex: { display: 'flex', gap: '20px', marginBottom: '15px', flexWrap: 'wrap' },
    itemField: { flex: '1', minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '0.9rem', fontWeight: '600', color: '#475569' },
    input: { padding: '10px 14px', borderRadius: '8px', border: '2px solid #cbd5e1', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s', backgroundColor: '#ffffff', boxSizing: 'border-box', width: '100%' },
    teksPdfBox: { display: 'none', padding: '10px 14px', borderRadius: '8px', border: '2px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '0.95rem', color: '#1e293b', lineHeight: '1.5', minHeight: '21px' },
    
    // Blok Soal & Kontainer Kolom
    blokSoal: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', pageBreakInside: 'avoid', breakInside: 'avoid' },
    teksPertanyaan: { fontSize: '1rem', fontWeight: '600', color: '#1e293b', margin: '0 0 15px 0', lineHeight: '1.5' },
    tabelTigaKolom: { display: 'flex', gap: '15px', flexWrap: 'wrap' },
    selInput: { flex: '1', minWidth: '240px', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' },
    tagKolom: { fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', display: 'block' },
    textarea: { width: '100%', minHeight: '85px', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', resize: 'none' },
    textareaPdf: { display: 'none', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '0.9rem', color: '#1e293b', lineHeight: '1.5', whiteSpace: 'pre-wrap', wordBreak: 'break-word', minHeight: '85px' },
    
    // Baris tabel eksperimen dua kolom samping
    barisEksperimen: { display: 'flex', gap: '15px', padding: '12px', borderBottom: '1px solid #e2e8f0', flexWrap: 'wrap', alignItems: 'center' },
    labelSamping: { width: '180px', minWidth: '150px', fontSize: '0.95rem', color: '#1e3a8a' },
    inputSplit: { flex: '1', display: 'flex', gap: '15px', minWidth: '300px' },
    
    // Feedback Box
    feedbackBox: { backgroundColor: '#f3e5f5', color: '#4a148c', borderLeft: '5px solid #9c27b0', borderRadius: '0 12px 12px 0', textAlign: 'left', padding: '20px', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '25px', pageBreakInside: 'avoid', breakInside: 'avoid' },
    
    // Submit area diluar cetakan
    submitArea: { display: 'flex', justifyContent: 'center', marginTop: '30px' },
    buttonSubmit: { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#ffffff', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)', transition: 'all 0.2s' }
  };

  const getBadgeStyle = (colorType) => {
    const colors = {
      blue: { bg: '#e0f2fe', text: '#0369a1' },
      green: { bg: '#dcfce7', text: '#15803d' },
      purple: { bg: '#f3e8ff', text: '#6b21a8' },
      orange: { bg: '#ffedd5', text: '#c2410c' }
    };
    const selected = colors[colorType] || colors.blue;
    return {
      display: 'inline-block',
      padding: '6px 14px',
      borderRadius: '6px',
      fontSize: '0.9rem',
      fontWeight: '700',
      backgroundColor: selected.bg,
      color: selected.text,
      marginBottom: '12px'
    };
  };

  return (
    <div style={styles.container} className="container-lkpd-interaktif">
      
      {/* AREA UTAMA YANG AKAN DICETAK MENJADI PDF */}
      <div id="printable-area-lkpd3" style={styles.printableArea} className="sub-area-cetak">
        
        {/* HEADER LKPD */}
        <div style={styles.headerBox} className="header-box-lkpd2">
          <span style={styles.badgeAktivitas} className="badge-aktivitas">Aktivitas Eksperimen (Research Based Materials)</span>
          <h2 style={styles.h2}>LEMBAR KERJA PESERTA DIDIK DIGITAL (LKPD-D)</h2>
          <h3 style={styles.h3}>Aktivitas 3: Pengujian Hipotesis Struktur Kontrol & Penyiapan Presentasi Komunikatif</h3>
          <p style={styles.keteranganModul} className="keterangan-buku-panduan">🧪 <strong>Tujuan:</strong> Menguji kebenaran hipotesis kelompok pada aktivitas sebelumnya menggunakan interpreter terminal Python.</p>
        </div>

        {/* REKAP IDENTITAS TIM */}
        <div style={styles.boxForm} className="box-form-identitas">
          <div style={styles.subSeksiJudul} style={{ color: '#b45309', fontWeight: '700', marginBottom: '15px' }}>👥 Identitas Tim Peneliti Kelompok</div>
          <div style={styles.barisFlex} className="baris-input-flex">
            <div style={styles.itemField} className="item-field">
              <label style={styles.label}>Nama Kelompok / Tim :</label>
              <input 
                type="text" 
                name="namaTim" 
                className="input-web-lkpd3"
                style={styles.input}
                placeholder="Ketik nama kelompok..." 
                value={kelompok.namaTim} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd3" style={styles.teksPdfBox}>
                {kelompok.namaTim || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
            <div style={styles.itemField} className="item-field">
              <label style={styles.label}>Kelas :</label>
              <input 
                type="text" 
                name="kelas" 
                className="input-web-lkpd3"
                style={styles.input}
                placeholder="Ketik kelas..." 
                value={kelompok.kelas} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd3" style={styles.teksPdfBox}>
                {kelompok.kelas || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
          </div>
        </div>

        {/* PENGANTAR STUDI KASUS */}
        <div style={styles.feedbackBox} className="box-interaktif-feedback">
          📢 <strong>Agenda Percobaan Kelompok:</strong> Rencana (Algoritma) sudah kita amankan pada aktivitas 2, bahan baku (Tipe Data) juga sudah kita pilah. Sekarang saatnya kita memasukkan bahan-bahan tersebut ke dalam <strong>Wadah (Variabel)</strong> dan mengolahnya dengan <strong>Alat Masak (Operator)</strong>. Mari kita buktikan bersama tim: Apakah dugaan-dugaan kalian di tabel sebelumnya benar-benar bekerja saat dijalankan oleh mesin Python?
        </div>

        {/* PENGUJIAN 1: INPUT BLOK KODE PROGRAM PYTHON */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('purple')} className="badge-soal-interaktif b-ungu">💻 PENGUJIAN 1: Implementasi Kode Program Python</div>
          <p style={styles.teksPertanyaan}>Salin dan tempelkan (paste) seluruh baris blok kode program simulasi sistem pemesanan Dubai Chewy Cookie Janis yang sudah dirancang dan sukses dieksekusi kelompok di IDLE/Terminal Python!</p>
          
          <div style={{...styles.selInput, backgroundColor: '#faf5ff'}}>
            <span style={{...styles.tagKolom, color: '#6b21a8'}}>📌 Source Code Python</span>
            <textarea 
              className="textarea-editor-kode textarea-web-lkpd3"
              style={{...styles.textarea, minHeight: '150px', fontFamily: 'Consolas, Monaco, monospace', backgroundColor: '#ffffff'}}
              placeholder="# Tulis atau tempelkan kode Python kelompokmu di sini...&#10;stok_kue = 50&#10;jumlah_beli = int(input('Masukkan jumlah beli: '))"
              value={kodeProgram}
              onChange={handleKodeChange}
              onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
            <div className="textarea-pdf-lkpd3" style={{...styles.textareaPdf, fontFamily: 'Consolas, Monaco, monospace', minHeight: '150px'}}>
              {kodeProgram || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum ada kode program yang ditempelkan...</span>}
            </div>
          </div>
        </div>

        {/* PENGUJIAN 2: TABEL INPUT PEMBUKTIAN 5 HIPOTESIS */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('blue')} className="badge-soal-interaktif b-biru">🔬 PENGUJIAN 2: Pengisian Tabel Pembuktian Hasil Eksperimen</div>
          <p style={styles.teksPertanyaan}>Isi data pembuktian di bawah ini berdasarkan hasil running eksperimen kode program yang telah kalian buat!</p>
          
          {/* BARIS DATA HIPOTESIS 1 */}
          <div style={styles.barisEksperimen} className="baris-tabel-eksperimen">
            <div style={styles.labelSamping} className="label-hipotesis-samping"><strong>Hipotesis 1</strong><br />(Algoritma)</div>
            <div style={styles.inputSplit} className="input-split-eksperimen">
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🔬 Langkah Pengujian</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Langkah Pengujian kelompok..." value={uji1.langkah} onChange={(e) => handleUjiChange(1, 'langkah', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji1.langkah || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🎯 Hasil Eksperimen Terminal</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Hasil yang Didapatkan di terminal..." value={uji1.hasil} onChange={(e) => handleUjiChange(1, 'hasil', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji1.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
            </div>
          </div>

          {/* BARIS DATA HIPOTESIS 2 */}
          <div style={styles.barisEksperimen} className="baris-tabel-eksperimen">
            <div style={styles.labelSamping} className="label-hipotesis-samping"><strong>Hipotesis 2</strong><br />(Variabel & Tipe Data)</div>
            <div style={styles.inputSplit} className="input-split-eksperimen">
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🔬 Langkah Pengujian</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Langkah Pengujian kelompok..." value={uji2.langkah} onChange={(e) => handleUjiChange(2, 'langkah', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji2.langkah || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🎯 Hasil Eksperimen Terminal</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Hasil yang Didapatkan di terminal..." value={uji2.hasil} onChange={(e) => handleUjiChange(2, 'hasil', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji2.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
            </div>
          </div>

          {/* BARIS DATA HIPOTESIS 3 */}
          <div style={styles.barisEksperimen} className="baris-tabel-eksperimen">
            <div style={styles.labelSamping} className="label-hipotesis-samping"><strong>Hipotesis 3</strong><br />(Struktur Kontrol)</div>
            <div style={styles.inputSplit} className="input-split-eksperimen">
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🔬 Langkah Pengujian</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Langkah Pengujian kelompok..." value={uji3.langkah} onChange={(e) => handleUjiChange(3, 'langkah', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji3.langkah || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🎯 Hasil Eksperimen Terminal</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Hasil yang Didapatkan di terminal..." value={uji3.hasil} onChange={(e) => handleUjiChange(3, 'hasil', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji3.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
            </div>
          </div>

          {/* BARIS DATA HIPOTESIS 4 */}
          <div style={styles.barisEksperimen} className="baris-tabel-eksperimen">
            <div style={styles.labelSamping} className="label-hipotesis-samping"><strong>Hipotesis 4</strong><br />(Strategi Keamanan)</div>
            <div style={styles.inputSplit} className="input-split-eksperimen">
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🔬 Langkah Pengujian</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Langkah Pengujian kelompok..." value={uji4.langkah} onChange={(e) => handleUjiChange(4, 'langkah', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji4.langkah || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🎯 Hasil Eksperimen Terminal</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Hasil yang Didapatkan di terminal..." value={uji4.hasil} onChange={(e) => handleUjiChange(4, 'hasil', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji4.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
            </div>
          </div>

          {/* BARIS DATA HIPOTESIS 5 */}
          <div style={styles.barisEksperimen} className="baris-tabel-eksperimen">
            <div style={styles.labelSamping} className="label-hipotesis-samping"><strong>Hipotesis 5</strong><br />(Klasifikasi Data)</div>
            <div style={styles.inputSplit} className="input-split-eksperimen">
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🔬 Langkah Pengujian</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Langkah Pengujian kelompok..." value={uji5.langkah} onChange={(e) => handleUjiChange(5, 'langkah', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji5.langkah || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
              <div style={styles.selInput}>
                <span style={styles.tagKolom}>🎯 Hasil Eksperimen Terminal</span>
                <textarea className="textarea-web-lkpd3" style={styles.textarea} placeholder="Hasil yang Didapatkan di terminal..." value={uji5.hasil} onChange={(e) => handleUjiChange(5, 'hasil', e.target.value, e)} />
                <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{uji5.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
              </div>
            </div>
          </div>
        </div>

        {/* KKO SEKSI: PERSIAPAN PRESENTASI DENGAN BAHASA KOMUNIKATIF */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('green')} className="badge-soal-interaktif b-hijau">🗣️ KKO: Lembar Persiapan Materi Presentasi Komunikatif</div>
          <p style={styles.teksPertanyaan}>
            Setelah eksperimen selesai, persiapkan materi presentasi kelompokmu. Kamu dianggap memenuhi kategori <strong>"Bahasa yang Komunikatif"</strong> jika mampu merancang penjelasan dengan kalimat sederhana/analogi sehari-hari tanpa menghilangkan akurasi teknis Python!
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} className="form-presentasi-area">
            <div style={styles.selInput} className="field-presentasi">
              <span style={styles.tagKolom}>📋 1. Definisikan dengan Analogi (Perumpamaan Variabel sebagai Toples/Wadah/Kotak Berlabel):</span>
              <textarea 
                className="textarea-web-lkpd3"
                style={styles.textarea}
                placeholder="Contoh: Variabel itu seperti kotak label. Kita beri nama 'stok_kue', lalu kita masukkan angka 10 ke dalamnya..." 
                value={presentasi.analogi}
                onChange={(e) => handlePresentasiChange('analogi', e.target.value, e)}
              />
              <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{presentasi.analogi || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>

            <div style={styles.selInput} className="field-presentasi">
              <span style={styles.tagKolom}>📋 2. Demonstrasikan Fungsi Operator (Menghitung Syarat/Total Pesanan Dubai Chewy Cookie Janis):</span>
              <textarea 
                className="textarea-web-lkpd3"
                style={styles.textarea}
                placeholder="Contoh: Operator perkalian (*) kami gunakan untuk mengalikan jumlah_box dengan harga_satuan agar sistem tahu total bayar..." 
                value={presentasi.operator}
                onChange={(e) => handlePresentasiChange('operator', e.target.value, e)}
              />
              <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{presentasi.operator || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>

            <div style={styles.selInput} className="field-presentasi">
              <span style={styles.tagKolom}>📋 3. Jelaskan Temuan Hambatan (Error yang sempat ditemui tim saat melakukan running coding beserta solusinya):</span>
              <textarea 
                className="textarea-web-lkpd3"
                style={styles.textarea}
                placeholder="Tuliskan temuan kendala kelompok, misalnya salah mengetik tipe data (TypeError) atau salah indentasi blok kode (IndentationError)..." 
                value={presentasi.temuanError}
                onChange={(e) => handlePresentasiChange('temuanError', e.target.value, e)}
              />
              <div className="textarea-pdf-lkpd3" style={styles.textareaPdf}>{presentasi.temuanError || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

      </div>

      {/* DOUBLE-ACTION BUTTON TRIGGER */}
      <div style={styles.submitArea} className="box-action-submit">
        <button 
          onClick={handleCetakDanKirim} 
          style={styles.buttonSubmit}
          className="tombol-submit-lkpd3"
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #059669 0%, #047857 100%)';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            e.target.style.transform = 'translateY(0px)';
            e.target.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.4)';
          }}
          onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
          onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
        >
          🔒 Kunci Hasil Eksperimen, Kirim ke Drive Guru & Unduh PDF
        </button>
      </div>

    </div>
  );
}