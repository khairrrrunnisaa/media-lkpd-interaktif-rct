import React, { useState, useEffect } from 'react';

export default function InteractiveLKPD2() {
  // ==========================================
  // 1. INITIAL STATE & STORAGE MANAGEMENT
  // ==========================================
  const [kelompok, setKelompok] = useState({ namaTim: '', anggota: '', kelas: '' });
  
  // State 5 Hipotesis Terstruktur (Sementara, Langkah Uji, Hasil Diharapkan)
  const [hipotesis1, setHipotesis1] = useState({ sementara: '', uji: '', hasil: '' });
  const [hipotesis2, setHipotesis2] = useState({ sementara: '', uji: '', hasil: '' });
  const [hipotesis3, setHipotesis3] = useState({ sementara: '', uji: '', hasil: '' });
  const [hipotesis4, setHipotesis4] = useState({ sementara: '', uji: '', hasil: '' });
  const [hipotesis5, setHipotesis5] = useState({ sementara: '', uji: '', hasil: '' });

  // State Pengingat Refleksi Pertemuan Sebelumnya (Aktivitas 1)
  const [jawabanPertemuan1, setJawabanPertemuan1] = useState(
    'Sistem komputer membutuhkan urutan instruksi yang kaku (Algoritma) mulai dari proses menekan tombol power, pengecekan komponen hardware oleh BIOS, hingga sistem operasi siap menerima input pengguna.'
  );

  // Ambil Data Otomatis saat Halaman Dibuka/Refresh
  useEffect(() => {
    const savedKelompok = localStorage.getItem('act2_kelompok');
    const savedH1 = localStorage.getItem('act2_h1');
    const savedH2 = localStorage.getItem('act2_h2');
    const savedH3 = localStorage.getItem('act2_h3');
    const savedH4 = localStorage.getItem('act2_h4');
    const savedH5 = localStorage.getItem('act2_h5');
    const savedAct1 = localStorage.getItem('lkpd_jawaban'); 

    if (savedKelompok) setKelompok(JSON.parse(savedKelompok));
    if (savedH1) setHipotesis1(JSON.parse(savedH1));
    if (savedH2) setHipotesis2(JSON.parse(savedH2));
    if (savedH3) setHipotesis3(JSON.parse(savedH3));
    if (savedH4) setHipotesis4(JSON.parse(savedH4));
    if (savedH5) setHipotesis5(JSON.parse(savedH5));
    if (savedAct1 && savedAct1.trim() !== "") setJawabanPertemuan1(savedAct1);
  }, []);

  // Fungsi Pembantu Penyimpanan Otomatis (Auto-Save)
  const autoSave = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const handleKelompokChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...kelompok, [name]: value };
    setKelompok(updated);
    autoSave('act2_kelompok', updated);
  };

  const handleHipotesisChange = (id, field, value, e) => {
    // Efek interaktif: Menyesuaikan tinggi textarea otomatis sesuai dengan teks yang diketik
    if (e && e.target) {
      e.target.style.height = "auto";
      e.target.style.height = e.target.scrollHeight + "px";
    }

    if (id === 1) { const u = { ...hipotesis1, [field]: value }; setHipotesis1(u); autoSave('act2_h1', u); }
    if (id === 2) { const u = { ...hipotesis2, [field]: value }; setHipotesis2(u); autoSave('act2_h2', u); }
    if (id === 3) { const u = { ...hipotesis3, [field]: value }; setHipotesis3(u); autoSave('act2_h3', u); }
    if (id === 4) { const u = { ...hipotesis4, [field]: value }; setHipotesis4(u); autoSave('act2_h4', u); }
    if (id === 5) { const u = { ...hipotesis5, [field]: value }; setHipotesis5(u); autoSave('act2_h5', u); }
  };

  // ==========================================
  // 2. DOUBLE-ACTION: DOWNLOAD & UPLOAD DRIVE
  // ==========================================
  const executeDownloadAndUpload = async () => {
    const tombol = document.querySelector('.tombol-submit-lkpd2');
    const teksAsli = tombol.innerHTML;
    tombol.innerHTML = "⏳ Memproses Dokumen & Mengirim ke Drive Guru...";
    tombol.disabled = true;

    // --- 🚀 [Mekanisme Tukar DOM]: Sembunyikan Input/Textarea Kaku ---
    const semuaInputWeb = document.querySelectorAll('.input-web-lkpd2');
    const semuaTeksPdf = document.querySelectorAll('.teks-pdf-lkpd2');
    const semuaTextareaWeb = document.querySelectorAll('.textarea-web-lkpd2');
    const semuaTextareaPdf = document.querySelectorAll('.textarea-pdf-lkpd2');

    semuaInputWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTeksPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));
    semuaTextareaWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTextareaPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));

    const namaFile = `LKPD2_Kelas_${kelompok.kelas || 'Kosong'}_Kelompok_${kelompok.namaTim || 'TanpaNama'}.pdf`;
    const jembatanAppsScriptURL = "https://script.google.com/macros/s/AKfycbxfGbM1a9NhkMsN_Svx0QMcjU-CqL0q3Uh63p4mP1RS9L5ZBejx_FpgS7ZviGvecBKZ/exec";

    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById('printable-area-lkpd2');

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
      // Menghindari pemotongan paksa di tengah-tengah komponen utama
      pagebreak:    { mode: ['css', 'legacy'], avoid: ['.box-form-identitas', '.seksi-refleksi-transisi', '.kartu-studi-kasus-janis', '.blok-soal-interaktif', '.box-interaktif-feedback'] }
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
      } catch (error) {
        console.error("Koneksi Apps Script Gagal: ", error);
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
  // 3. STYLE DEFINITIONS (PALETTE & DESIGN)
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
    
    // Refleksi & Studi Kasus
    boxRefleksi: { backgroundColor: '#eff6ff', borderLeft: '5px solid #3b82f6', padding: '20px', borderRadius: '0 12px 12px 0', marginBottom: '25px', pageBreakInside: 'avoid', breakInside: 'avoid' },
    mediaReview: { display: 'flex', gap: '20px', margin: '15px 0', flexWrap: 'wrap' },
    kartuVideo: { flex: '1', minWidth: '280px', backgroundColor: '#ffffff', padding: '15px', borderRadius: '8px', border: '1px solid #bfdbfe' },
    arsipSiswa: { flex: '1', minWidth: '280px', backgroundColor: '#ffffff', padding: '15px', borderRadius: '8px', border: '1px solid #bfdbfe' },
    quote: { margin: '8px 0 0 0', fontStyle: 'italic', color: '#64748b', fontSize: '0.95rem', lineHeight: '1.5' },
    paragrafTantangan: { lineHeight: '1.6', fontSize: '1rem', color: '#334155', margin: '15px 0 0 0' },
    
    kartuJanis: { background: 'linear-gradient(to right, #fdf2f8, #fce7f3)', borderLeft: '5px solid #ec4899', padding: '22px', borderRadius: '0 12px 12px 0', marginBottom: '30px', pageBreakInside: 'avoid', breakInside: 'avoid' },
    labelKasus: { fontWeight: '800', color: '#9d174d', fontSize: '1.1rem', marginBottom: '12px' },
    narasiKasus: { fontSize: '0.95rem', lineHeight: '1.6', color: '#4d052e', display: 'flex', flexDirection: 'column', gap: '10px' },
    
    // Blok Soal Hipotesis & Tabel Tiga Kolom
    blokSoal: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', pageBreakInside: 'avoid', breakInside: 'avoid' },
    teksPertanyaan: { fontSize: '1rem', fontWeight: '600', color: '#1e293b', margin: '0 0 15px 0', lineHeight: '1.5' },
    tabelTigaKolom: { display: 'flex', gap: '15px', flexWrap: 'wrap' },
    selInput: { flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' },
    tagKolom: { fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', display: 'block' },
    textarea: { width: '100%', minHeight: '85px', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', resize: 'none' },
    textareaPdf: { display: 'none', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '0.9rem', color: '#1e293b', lineHeight: '1.5', whiteSpace: 'pre-wrap', wordBreak: 'break-word', minHeight: '85px' },
    
    // Feedback komputer intermediate
    feedbackBox: { backgroundColor: '#f0fdf4', border: '1px dashed #22c55e', color: '#166534', padding: '15px', borderRadius: '10px', textAlign: 'center', fontWeight: '500', margin: '25px 0', pageBreakInside: 'avoid', breakInside: 'avoid' },
    
    // Submit area diluar cetakan
    submitArea: { display: 'flex', justifyContent: 'center', marginTop: '30px' },
    buttonSubmit: { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#ffffff', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)', transition: 'all 0.2s' }
  };

  const getBadgeStyle = (colorType) => {
    const colors = {
      blue: { bg: '#e0f2fe', text: '#0369a1' },
      green: { bg: '#dcfce7', text: '#15803d' },
      purple: { bg: '#f3e8ff', text: '#6b21a8' },
      red: { bg: '#fee2e2', text: '#b91c1c' },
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
      <div id="printable-area-lkpd2" style={styles.printableArea} className="sub-area-cetak">
        
        {/* HEADER LKPD */}
        <div style={styles.headerBox} className="header-box-lkpd2">
          <span style={styles.badgeAktivitas} className="badge-aktivitas">Aktivitas Kelompok (Kolaboratif)</span>
          <h2 style={styles.h2}>LEMBAR KERJA PESERTA DIDIK DIGITAL (LKPD-D)</h2>
          <h3 style={styles.h3}>Aktivitas 2: Analisis Berpikir Komputasional Pada Struktur Kontrol & Tipe Data</h3>
          <p style={styles.keteranganModul} className="keterangan-buku-panduan">📖 Gunakan PDF Materi (Algoritma, Tipe Data, Variabel, Operator) sebagai modul referensi penyelidikan kelompok.</p>
        </div>

        {/* COMPONENT: IDENTITAS ANGGOTA KELOMPOK */}
        <div style={styles.boxForm} className="box-form-identitas">
          <div style={styles.subSeksiJudul} className="judul-sub-seksi">👥 Susunan Anggota Kelompok Kerja</div>
          <div style={styles.barisFlex} className="baris-input-flex">
            <div style={styles.itemField} className="item-field">
              <label style={styles.label}>Nama Kelompok / Tim :</label>
              <input 
                type="text" 
                name="namaTim" 
                className="input-web-lkpd2"
                style={styles.input}
                placeholder="Misal: Kelompok Python 1..." 
                value={kelompok.namaTim} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd2" style={styles.teksPdfBox}>
                {kelompok.namaTim || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
            <div style={styles.itemField} className="item-field">
              <label style={styles.label}>Kelas :</label>
              <input 
                type="text" 
                name="kelas" 
                className="input-web-lkpd2"
                style={styles.input}
                placeholder="Misal: X PPLG 2..." 
                value={kelompok.kelas} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd2" style={styles.teksPdfBox}>
                {kelompok.kelas || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
          </div>
          <div style={{...styles.itemField, width: '100%'}} className="item-field skop-penuh">
            <label style={styles.label}>Anggota Kelompok (Nama Lengkap) :</label>
            <input 
              type="text" 
              name="anggota" 
              className="input-web-lkpd2"
              style={styles.input}
              placeholder="Contoh: Dani, Siska, Roni, Amanda..." 
              value={kelompok.anggota} 
              onChange={handleKelompokChange} 
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
            <div className="teks-pdf-lkpd2" style={styles.teksPdfBox}>
              {kelompok.anggota || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
            </div>
          </div>
        </div>

        {/* COMPONENT: TRANSISI ALUR & REFLEKSI VIDEO */}
        <div style={styles.boxRefleksi} className="seksi-refleksi-transisi">
          <div style={styles.subSeksiJudul} className="judul-sub-seksi">🤖 Pengingat Alur: Dari Instruksi Mesin ke Aktivitas Manusia</div>
          
          <div style={styles.mediaReview} className="area-media-review">
            <div style={styles.kartuVideo} className="kartu-video-simbol">
              <span style={{color: '#1e3a8a', display: 'block', marginBottom: '6px'}}>📺 <strong>[Review Media]</strong></span>
              <strong style={{fontSize: '0.95rem', color: '#1e293b'}}>Video Mengoperasikan Komputer</strong>
              <p style={{margin: '6px 0 0 0', fontSize: '0.85rem', color: '#64748b'}}>Siswa diingatkan kembali mengenai keteraturan kaku yang dialami mesin saat pertama kali dinyalakan.</p>
            </div>
            
            <div style={styles.arsipSiswa} className="jawaban-arsip-siswa">
              <span style={{color: '#b45309', display: 'block', marginBottom: '6px'}}>🧠 <strong>Memori Hasil Pengamatan Kamu (Aktivitas 1):</strong></span>
              <blockquote style={styles.quote} className="isi-quote-arsip">"{jawabanPertemuan1}"</blockquote>
            </div>
          </div>

          <p style={styles.paragrafTantangan} className="paragraf-tantangan-logis">
            💡 <strong>Pertanyaan Kolaboratif:</strong> Setelah mengamati dan memprediksi proses yang terjadi pada mesin saat mengoperasikan komputer di atas, kita tahu bahwa komputer membutuhkan aturan yang sangat kaku (Algoritma) agar sistemnya tidak berantakan/error. 
            Lalu, bagaimana jika algoritma ini kita gunakan untuk menyelesaikan masalah manusia lainnya di dunia nyata? Sebab, aktivitas manusia pun bisa berantakan jika tidak memiliki langkah yang pasti. Mari bantu selesaikan masalah toko Janis berikut!
          </p>
        </div>

        {/* COMPONENT: STUDI KASUS UTAMA */}
        <div style={styles.kartuJanis} className="kartu-studi-kasus-janis">
          <div style={styles.labelKasus} className="label-kasus">🛒 STUDI KASUS UTAMA: Sistem Pemesanan Dubai Chewy Cookie Janis</div>
          <div style={styles.narasiKasus} className="konten-narasi-kasus">
            <p style={{margin:0}}>
              Ketika Dubai Chewy Cookie yang merupakan cemilan viral asal Korea Selatan menjadi tren di banyak negara, Janis yang memiliki hobi baking tertarik untuk mengambil peluang dengan mencoba menjual Dubai Chewy Cookie yang dia buat sendiri. Karena sebelumnya Janis belum pernah berjualan, ia belum memiliki pasar sehingga memberlakukan sistem Pre-Order (PO) dan mengelolanya secara manual.
            </p>
            <p style={{margin:0}}>
              Janis menyebarkan nomor WhatsApp-nya untuk dihubungi calon pembeli. Ketika ada pembeli, Janis akan mencatat pesanan di buku besar, menghitung total harga menggunakan kalkulator tangan, dan mengecek bukti transfer satu per satu di mutasi bank.
            </p>
            <p style={{margin:0}}>
              Hingga beberapa bulan kemudian, peminat Dubai Chewy Cookie yang Janis jual semakin meningkat dan muncul banyak kesalahan <em>(human error)</em> karena Janis mengelolanya seorang diri. Terkadang Janis melewatkan chat pembeli sehingga pesanan tidak tercatat di buku besar, salah menghitung kembalian saat terburu-buru, urutan pengiriman yang berantakan dimana pelanggan yang memesan lebih dulu justru dikirim paling akhir, hingga kehabisan bahan baku tanpa disadari karena terus menerus menerima pesanan sementara tidak sesuai dengan stok bahan baku yang ada.
            </p>
            <p style={{margin: '5px 0 0 0', fontWeight: '700', color: '#9d174d'}} className="kesimpulan-kebutuhan">
              🎯 Karena ingin bekerja dengan lebih efisien dan agar bisnis ini bertahan lama, Janis memerlukan bantuan untuk merancang urutan langkah kerja yang pasti (Algoritma) dalam sistem penjualannya agar semua masalah yang ada dapat teratasi!
            </p>
          </div>
        </div>

        {/* ==========================================
            TABEL LEMBAR KERJA INTERAKTIF (5 HIPOTESIS)
           ========================================== */}

        {/* HIPOTESIS 1 */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('blue')} className="badge-soal-interaktif b-biru">HIPOTESIS 1: Perancangan Struktur Langkah Algoritma Sistem</div>
          <p style={styles.teksPertanyaan} className="teks-pertanyaan">Apa prediksi langkah yang bisa diberikan untuk sistem pemesanan Dubai Chewy Cookie Janis agar dapat menyelesaikan masalah-masalah yang sedang Janis hadapi?</p>
          <div style={styles.tabelTigaKolom} className="tabel-tiga-kolom">
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#0369a1'}} className="tag-kolom">📌 Hipotesis Sementara</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Ketik dugaan/analisis awal kelompok..." value={hipotesis1.temporary || hipotesis1.sementara} onChange={(e) => handleHipotesisChange(1, 'sementara', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis1.sementara || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#0369a1'}} className="tag-kolom">🔬 Langkah Pengujian (di Python)</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Bagaimana mengujinya menggunakan kode program?..." value={hipotesis1.uji} onChange={(e) => handleHipotesisChange(1, 'uji', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis1.uji || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#0369a1'}} className="tag-kolom">🎯 Hasil yang Diharapkan</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Output/respon komputer yang seharusnya keluar?..." value={hipotesis1.hasil} onChange={(e) => handleHipotesisChange(1, 'hasil', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis1.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

        {/* HIPOTESIS 2 */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('green')} className="badge-soal-interaktif b-hijau">HIPOTESIS 2: Penentuan Variabel & Tipe Data Input</div>
          <p style={styles.teksPertanyaan} className="teks-pertanyaan">Berdasarkan langkah yang kamu prediksi, data apa saja yang perlu dicatat di dalam variabel sistem pemesanan Janis? Tentukan jenis tipe datanya!</p>
          <div style={styles.tabelTigaKolom} className="tabel-tiga-kolom">
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#15803d'}} className="tag-kolom">📌 Hipotesis Sementara</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Misal: nama (string), jumlah (integer)..." value={hipotesis2.temporary || hipotesis2.sementara} onChange={(e) => handleHipotesisChange(2, 'sementara', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis2.sementara || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#15803d'}} className="tag-kolom">🔬 Langkah Pengujian</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Gunakan fungsi bawaan apa untuk mengecek tipe data?..." value={hipotesis2.uji} onChange={(e) => handleHipotesisChange(2, 'uji', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis2.uji || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#15803d'}} className="tag-kolom">🎯 Hasil yang Diharapkan</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Bagaimana bentuk respon terminal komputer?..." value={hipotesis2.hasil} onChange={(e) => handleHipotesisChange(2, 'hasil', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis2.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

        {/* PENGUATAN INTERAKTIF INTERMEDIATE */}
        <div style={styles.feedbackBox} className="box-interaktif-feedback">
          💻 <strong>Sistem Komputer Berkata:</strong> "Wah, rencana rancangan variabel dan algoritma awal kelompok kalian hebat sekali! Mari kita perdalam ke perbandingan struktur kontrol program!"
        </div>

        {/* BAGIAN MATERI STUDI KASUS: 3 RENCANA JANIS */}
        <div style={styles.kartuJanis} className="kartu-studi-kasus-janis">
          <div style={styles.labelKasus} className="label-kasus">🔍 STUDI KASUS TAMBAHAN: Analisis Tiga Rencana Alur Kerja Janis</div>
          <div style={{...styles.narasiKasus, color: '#4d052e'}} className="konten-narasi-kasus">
            <p style={{margin:0}}>
              Ternyata, saat kalian membantu Janis menyiapkan rencana alur kerja untuk website pemesanan miliknya, Janis juga sudah menyiapkan alur kerja tersebut. Namun karena banyak pertimbangan, Janis sampai membuat tiga rencana dengan beberapa perbedaan struktur kontrol. Coba bantu bandingkan rencana-rencana tersebut:
            </p>
            <p style={{margin:0}}>
              <strong>Rencana B (Percabangan):</strong> Janis merancang alurnya agar: (1) Pelanggan mengisi formulir pemesanan, (2) Sistem melakukan pengecekan: Jika jumlah pesanan masih dalam batas kuota harian (maksimal per harinya 50 buah), maka sistem melanjutkan ke instruksi pembayaran. Jika tidak, maka sistem akan menghentikan proses dan menampilkan pesan "Slot Penuh".
            </p>
            <p style={{margin:0}}>
              <strong>Rencana C (Perulangan):</strong> Janis merancang alurnya agar otomatis mengirimkan pesan pengingat kepada 10 pelanggan yang belum membayar. Yaitu dengan: (1) Sistem mengambil 10 daftar nama pelanggan, (2) Sistem melakukan tugas: mengirim pesan pengingat dengan isi yang sama kepada pelanggan ke-1 lalu ke-2 dan seterusnya berulang kali sampai pelanggan ke-10 hingga akhirnya selesai.
            </p>
          </div>
        </div>

        {/* HIPOTESIS 3 */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('purple')} className="badge-soal-interaktif b-ungu">HIPOTESIS 3: Membedakan Karakteristik Struktur Kontrol Program</div>
          <p style={styles.teksPertanyaan} className="teks-pertanyaan">Temukan perbedaan pola cara kerja mesin pada Rencana A (Sekuensial lurus), Rencana B, dan Rencana C berdasarkan kata/kalimat kuncinya!</p>
          <div style={styles.tabelTigaKolom} className="tabel-tiga-kolom">
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#6b21a8'}} className="tag-kolom">📌 Hipotesis Sementara</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Prediksi perbedaan pola instruksi dari ketiga rencana..." value={hipotesis3.temporary || hipotesis3.sementara} onChange={(e) => handleHipotesisChange(3, 'sementara', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis3.sementara || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#6b21a8'}} className="tag-kolom">🔬 Langkah Pengujian</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Kata kunci kondisional/loop apa yang dicari pada modul PDF?..." value={hipotesis3.uji} onChange={(e) => handleHipotesisChange(3, 'uji', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis3.uji || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#6b21a8'}} className="tag-kolom">🎯 Hasil yang Diharapkan</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Sebutkan klasifikasi istilah tipe struktur kontrol tiap rencana..." value={hipotesis3.hasil} onChange={(e) => handleHipotesisChange(3, 'hasil', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis3.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

        {/* HIPOTESIS 4 */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('red')} className="badge-soal-interaktif b-merah">HIPOTESIS 4: Justifying Procedures - Validasi Keamanan Sistem Otomatis</div>
          <p style={styles.teksPertanyaan} className="teks-pertanyaan">Rencana mana yang paling aman and mampu mencegah human error (kehabisan bahan baku/stok berlebih) pada toko Janis? Berikan argumen rasional kelompok!</p>
          <div style={styles.tabelTigaKolom} className="tabel-tiga-kolom">
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#b91c1c'}} className="tag-kolom">📌 Hipotesis Sementara</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Pilih rencana terbaik dan sertakan argumen efisiensinya..." value={hipotesis4.temporary || hipotesis4.sementara} onChange={(e) => handleHipotesisChange(4, 'sementara', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis4.sementara || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#b91c1c'}} className="tag-kolom">🔬 Langkah Pengujian</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Simulasikan logika jika input_beli = 100 sedangkan kuota = 50..." value={hipotesis4.uji} onChange={(e) => handleHipotesisChange(4, 'uji', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis4.uji || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#b91c1c'}} className="tag-kolom">🎯 Hasil yang Diharapkan</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Bagaimana sistem menghentikan transaksi secara otomatis?..." value={hipotesis4.hasil} onChange={(e) => handleHipotesisChange(4, 'hasil', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis4.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

        {/* HIPOTESIS 5 */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <div style={getBadgeStyle('orange')} className="badge-soal-interaktif b-oranye">HIPOTESIS 5: Kategorisasi Struktur Organisasi Data Mentah</div>
          <p style={styles.teksPertanyaan} className="teks-pertanyaan">
            Berdasarkan ciri fisiknya, lakukan klasifikasi secara berurutan dan sistematis pada data mentah milik Janis berikut ke dalam kategori tipe datanya: 
            <br /><code style={{backgroundColor: '#fff7ed', padding: '2px 6px', borderRadius: '4px', fontSize: '0.9rem', color: '#ea580c', border: '1px solid #ffedd5'}}>Data Mentah: "Rebecca", "081234567891", 4, 120000.0, True, "Box", 0.6, False</code>
          </p>
          <div style={styles.tabelTigaKolom} className="tabel-tiga-kolom">
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#c2410c'}} className="tag-kolom">📌 Hipotesis Sementara</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Kelompokkan data mentah ke kategori teks, bulat, desimal, atau logika..." value={hipotesis5.temporary || hipotesis5.sementara} onChange={(e) => handleHipotesisChange(5, 'sementara', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis5.sementara || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#c2410c'}} className="tag-kolom">🔬 Langkah Pengujian</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Tulis prosedur runtutnya (Identifikasi fisik -> pencocokan definisi)..." value={hipotesis5.uji} onChange={(e) => handleHipotesisChange(5, 'uji', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis5.uji || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
            <div style={styles.selInput} className="sel-input-lkpd">
              <span style={{...styles.tagKolom, color:'#c2410c'}} className="tag-kolom">🎯 Hasil yang Diharapkan</span>
              <textarea className="textarea-web-lkpd2" style={styles.textarea} placeholder="Tuliskan tabel/pemetaan rumah tipe data akhir yang rapi..." value={hipotesis5.hasil} onChange={(e) => handleHipotesisChange(5, 'hasil', e.target.value, e)} />
              <div className="textarea-pdf-lkpd2" style={styles.textareaPdf}>{hipotesis5.hasil || <span style={{color:'#94a3b8', fontStyle:'italic'}}>Belum diisi...</span>}</div>
            </div>
          </div>
        </div>

      </div>

      {/* ACTION TRIGGER BUTTON */}
      <div style={styles.submitArea} className="box-action-submit">
        <button 
          onClick={executeDownloadAndUpload} 
          style={styles.buttonSubmit}
          className="tombol-submit-lkpd2"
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
          🔒 Kunci Jawaban, Kirim Berkas ke Drive Guru & Unduh PDF Kelompok
        </button>
      </div>

    </div>
  );
}