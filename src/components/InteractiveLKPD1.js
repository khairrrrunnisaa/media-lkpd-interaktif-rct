import React, { useState, useEffect } from 'react';

export default function InteractiveLKPD1() {
  const [identitas, setIdentitas] = useState({ nama: '', absen: ''});
  const [jawabanPrediksi, setJawabanPrediksi] = useState('');

  useEffect(() => {
    const savedIdentitas = localStorage.getItem('lkpd_identitas');
    const savedJawaban = localStorage.getItem('lkpd_jawaban');

    if (savedIdentitas) setIdentitas(JSON.parse(savedIdentitas));
    if (savedJawaban) {
      setJawabanPrediksi(savedJawaban);
      
      setTimeout(() => {
        const textarea = document.querySelector('.textarea-jawaban');
        if (textarea) {
          textarea.style.height = 'auto';
          textarea.style.height = textarea.scrollHeight + 'px';
        }
      }, 100);
    }
  }, []);

  const handleIdentitasChange = (e) => {
    const { name, value } = e.target;
    const updatedIdentitas = { ...identitas, [name]: value };
    setIdentitas(updatedIdentitas);
    localStorage.setItem('lkpd_identitas', JSON.stringify(updatedIdentitas));
  };

  const handleJawabanChange = (e) => {
    const value = e.target.value;
    setJawabanPrediksi(value);
    localStorage.setItem('lkpd_jawaban', value);

    const target = e.target;
    target.style.height = 'auto'; 
    target.style.height = target.scrollHeight + 'px'; 
  };

  // ===================================================
  // 🚀 PERBAIKAN TOTAL FUNGSI CETAK + PENGAMAN AUDIO ANTI EROR
  // ===================================================
  const handleCetakDanKirim = async () => {
  const tombol = document.querySelector('.tombol-submit-lkpd1') || document.querySelector('button[onClick*="Cetak"]');
  const teksAsli = tombol ? tombol.innerHTML : "Kunci Jawaban";
  if (tombol) {
    tombol.innerHTML = "⏳ Mengirim jawaban kepada guru...";
    tombol.disabled = true;
  }

  // === 🚀 [SOLUSI ANTI POTONG]: Ambil Semua Elemen Web vs PDF ===
  const areaInputWeb = document.querySelector('.textarea-jawaban');
  const areaTeksPdf = document.querySelector('.cetak-pdf-only');
  
  const inputNamaWeb = document.querySelector('.input-nama-web');
  const teksNamaPdf = document.querySelector('.teks-nama-pdf');
  
  const inputAbsenWeb = document.querySelector('.input-absen-web');
  const teksAbsenPdf = document.querySelector('.teks-absen-pdf');

  // Sembunyikan elemen input kaku, Munculkan teks elastis di PDF
  if (areaInputWeb && areaTeksPdf) {
    areaInputWeb.style.setProperty('display', 'none', 'important');
    areaTeksPdf.style.setProperty('display', 'block', 'important');
  }
  if (inputNamaWeb && teksNamaPdf) {
    inputNamaWeb.style.setProperty('display', 'none', 'important');
    teksNamaPdf.style.setProperty('display', 'block', 'important');
  }
  if (inputAbsenWeb && teksAbsenPdf) {
    inputAbsenWeb.style.setProperty('display', 'none', 'important');
    teksAbsenPdf.style.setProperty('display', 'block', 'important');
  }

  const namaSiswaAtauTim = identitas?.nama || 'Siswa_Aktivitas';
  const kelasSiswaAtauTim = identitas?.absen ? `Absen_${identitas.absen}` : 'Kosong';
  
  const namaFile = `LKPD1_Hasil_Siswa_${namaSiswaAtauTim}_${kelasSiswaAtauTim}.pdf`;
  const jembatanAppsScriptURL = "https://script.google.com/macros/s/AKfycbxqxhaQT7fHcmBkG0t9wnShkC8q4wwR8WmCTCXo8ZLt4WJIV3ZVIk1XiYlqZpe28x4/exec";

  const html2pdf = (await import('html2pdf.js')).default;
  const element = document.getElementById('printable-area-lkpd1');

  const opsiCetak = {
    margin:       [15, 15, 15, 15],
    filename:     namaFile,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { 
      scale: 2,             
      useCORS: true,
      logging: false,
      letterRendering: true,
      windowWidth: 750 
    },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }, 
    pagebreak:    { mode: ['css', 'legacy'], avoid: ['.kartu-studi-kasus-janis', '.blok-soal-interaktif'] }
  };

  // Jalankan Konversi PDF
  html2pdf().set(opsiCetak).from(element).outputPdf('datauristring').then(async (pdfDataUri) => {
    const base64Clean = pdfDataUri.split(',')[1];
    const payload = { namaTim: namaSiswaAtauTim, kelas: kelasSiswaAtauTim, filename: namaFile, pdfBase64: base64Clean };

    try {
      await fetch(jembatanAppsScriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (error) {
      console.error("Gagal mengirim ke Drive: ", error);
    }

    // Download Sisi Siswa
    html2pdf().set(opsiCetak).from(element).save().then(async () => {
      // === 🔄 Kembalikan Tampilan Layar Web Seperti Semula ===
      if (areaInputWeb && areaTeksPdf) {
        areaInputWeb.style.setProperty('display', 'block', 'important');
        areaTeksPdf.style.setProperty('display', 'none', 'important');
      }
      if (inputNamaWeb && teksNamaPdf) {
        inputNamaWeb.style.setProperty('display', 'block', 'important');
        teksNamaPdf.style.setProperty('display', 'none', 'important');
      }
      if (inputAbsenWeb && teksAbsenPdf) {
        inputAbsenWeb.style.setProperty('display', 'block', 'important');
        teksAbsenPdf.style.setProperty('display', 'none', 'important');
      }
      
      if (tombol) {
        tombol.innerHTML = teksAsli;
        tombol.disabled = false;
      }

      // ==========================================================
      // 🎁 PENAMBAHAN FITUR INTERAKTIF (PERBAIKAN TOTAL ANTI BREAKING EROR)
      // ==========================================================
      
      // Bungkus proses pemutaran suara dengan fungsi catch promise bawaan HTML5 Audio
      const putarSuaraSelamat = () => {
        const audio = new Audio('/audio/freesound_community-success-1-6297.mp3');
        audio.volume = 0.5;
        
        audio.play().catch((err) => {
          // Jika browser memblokir atau file tidak ketemu, dia hanya log di console
          // TIDAK AKAN melempar eror runtime merah di layar anak murid lagi
          console.log("Suara otomatis diblokir browser atau file mp3 belum pas jalurnya:", err.message);
        });
      };

      // Panggil fungsi suaranya
      putarSuaraSelamat();

      // Memanggil SweetAlert2 secara dinamis khusus di browser
      const Swal = (await import('sweetalert2')).default;
      Swal.fire({
        title: '🎉 Selamat, Hebat!',
        text: '💡 Kegiatan mengidentifikasi proses mengoperasikan komputer tersebut digunakan untuk membangun pemahaman awal bahwa komputer bekerja berdasarkan urutan langkah yang pasti (Algoritma). Jadi, sudah tau apa itu algoritma? ',
        icon: 'success',
        confirmButtonText: 'Oke, Lanjutkan Aktivitas Berikutnya!',
        confirmButtonColor: '#1e3a8a',
      });
      // ==========================================================

    });
  });
};
  // ==========================================
  // STYLING COMPONENT MANAGEMENT
  // ==========================================
  const styles = {
    container: {
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#0061c2',
      borderRadius: '16px',
      padding: '20px',
      color: '#334155',
      minHeight: '100vh',
      minWidth: '161vh'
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
      backgroundColor: '#e0f2fe',
      color: '#0369a1',
      padding: '6px 16px',
      borderRadius: '999px',
      fontSize: '0.85rem',
      fontWeight: '700',
      display: 'inline-block',
      marginBottom: '15px',
    },
    h2: { margin: '0 0 10px 0', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px', lineHeight: '1.3' },
    h3: { margin: '0', fontSize: '1.05rem', fontWeight: '400', color: '#bfdbfe', lineHeight: '1.4' },
    dividerLine: { background: 'linear-gradient(to right, #0284c7, #3b82f6)', height: '4px', borderRadius: '2px', width: '100%', marginTop: '15px' },
    
    boxForm: {
      backgroundColor: '#f1f5f9',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '25px',
      border: '1px solid #cbd5e1',
    },
    subSeksiJudul: { fontSize: '1.1rem', fontWeight: '700', color: '#1e3a8a', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' },
    barisFlex: { display: 'flex', gap: '20px', marginBottom: '15px', flexWrap: 'wrap' },
    itemField: { flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '0.9rem', fontWeight: '600', color: '#475569' },
    input: { padding: '12px 14px', borderRadius: '8px', border: '2px solid #cbd5e1', fontSize: '0.95rem', outline: 'none', backgroundColor: '#ffffff', boxSizing: 'border-box', width: '100%' },
    
    kartuStudi: { backgroundColor: '#ffffff', border: '2px solid #cbd5e1', borderRadius: '12px', padding: '22px', marginBottom: '30px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)', pageBreakInside: 'avoid', breakInside: 'avoid' },
    labelKasus: { fontWeight: '700', color: '#1e293b', fontSize: '1rem', marginBottom: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
    narasiKasus: { fontSize: '0.95rem', lineHeight: '1.6', color: '#334155' },
    olList: { paddingLeft: '20px', margin: '10px 0', display: 'flex', flexDirection: 'column', gap: '10px' },
    
    blokSoal: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', pageBreakInside: 'avoid', breakInside: 'avoid' },
    teksPertanyaan: { fontSize: '1rem', fontWeight: '600', color: '#1e293b', margin: '0 0 15px 0', lineHeight: '1.5' },
    
    selInput: { display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' },
    tagKolom: { fontSize: '0.85rem', fontWeight: '700', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '4px', color: '#0369a1' },
    textarea: { width: '100%', minHeight: '120px', padding: '14px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', backgroundColor: '#ffffff', color: '#1e293b' },
    
    feedbackBox: { backgroundColor: '#f0fdf4', color: '#115e59', borderLeft: '5px solid #10b981', borderRadius: '8px', textAlign: 'left', marginTop: '30px', padding: '20px', fontSize: '0.95rem', lineHeight: '1.6', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', pageBreakInside: 'avoid', breakInside: 'avoid' },
    submitArea: { display: 'flex', justifyContent: 'center', marginTop: '30px' },
    buttonSubmit: { background: 'linear-gradient(135deg, #0284c7 0%, #1e3a8a 100%)', color: '#ffffff', border: 'none', padding: '14px 28px', borderRadius: '8px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(2, 132, 199, 0.3)', transition: 'all 0.2s' }
  };

 return (
    <div style={styles.container} className="container-lkpd-interaktif">
      
      {/* KOTAK PUTIH UTAMA (Semua konten & Tombol sekarang di dalam sini) */}
      <div id="printable-area-lkpd1" style={styles.printableArea} className="sub-area-cetak">
        
        {/* HEADER LKPD */}
        <div style={styles.headerBox} className="header-box-lkpd2">
          <span style={styles.badgeAktivitas} className="badge-aktivitas">Aktivitas Mandiri (Conceptual Focus)</span>
          <h2 style={styles.h2}>LEMBAR KERJA PESERTA DIDIK</h2>
          <h3 style={styles.h3}>Aktivitas 1: Mengidenitifikasi Proses Mengoperasikan Komputer 🖥️</h3>
          <div style={styles.dividerLine} className="divider-line"></div>
        </div>

        {/* IDENTITAS SISWA */}
        <div style={styles.boxForm} className="box-form-identitas">
          <div style={styles.subSeksiJudul} className="judul-sub-seksi">👤 Identitas Peserta Didik</div>
          <div style={styles.barisFlex} className="baris-input-flex">
            
            {/* Kolom Nama Lengkap */}
            <div style={{ ...styles.itemField, flex: '2' }} className="item-field">
              <label style={styles.label}>Nama Lengkap :</label>
              <input 
                type="text" 
                name="nama" 
                className="input-nama-web"
                style={{ ...styles.input, display: 'block' }}
                placeholder="Masukkan nama lengkapmu" 
                value={identitas.nama} 
                onChange={handleIdentitasChange}
                title="Isi dengan benar karena akan berpengaruh kepada penilaian"
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                  if (e.target.value.trim() !== '') {
                    const ucapan = new SpeechSynthesisUtterance(`Nama terdaftar: ${e.target.value}. Silakan lanjutkan mengisi nomor absen.`);
                    ucapan.lang = 'id-ID';
                    ucapan.rate = 1.0;
                    window.speechSynthesis.speak(ucapan);
                  }
                }}
              />
              <div 
                className="teks-nama-pdf"
                style={{
                  display: 'none',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  border: '2px solid #cbd5e1',
                  fontSize: '0.95rem',
                  backgroundColor: '#ffffff',
                  color: '#1e293b',
                  lineHeight: '1.5',
                  minHeight: '21px'
                }}
              >
                {identitas.nama || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>

            {/* Kolom Nomor Absen */}
            <div style={{ ...styles.itemField, flex: '1' }} className="item-field">
              <label style={styles.label}>Nomor Absen :</label>
              <input 
                type="text" 
                name="absen" 
                className="input-absen-web"
                style={{ ...styles.input, display: 'block' }}
                placeholder="Masukkan nomor absenmu" 
                value={identitas.absen} 
                onChange={handleIdentitasChange} 
                title="Isi dengan benar karena akan berpengaruh kepada penilaian"
                onFocus={(e) => {
                  e.target.style.borderColor = '#3b82f6';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                  if (e.target.value.trim() !== '') {
                    const ucapan = new SpeechSynthesisUtterance(`Absen nomor ${e.target.value} terkonfirmasi. Semangat mengerjakan tugas algoritma hari ini!`);
                    ucapan.lang = 'id-ID';
                    ucapan.rate = 1.0;
                    window.speechSynthesis.speak(ucapan);
                  }
                }}
              />
              <div 
                className="teks-absen-pdf"
                style={{
                  display: 'none',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  border: '2px solid #cbd5e1',
                  fontSize: '0.95rem',
                  backgroundColor: '#ffffff',
                  color: '#1e293b',
                  lineHeight: '1.5',
                  minHeight: '21px'
                }}
              >
                {identitas.absen || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>

          </div>
        </div>

        {/* ILUSTRASI STUDI KASUS */}
        <div style={styles.kartuStudi} className="kartu-studi-kasus-janis">
          <div style={styles.labelKasus} className="label-kasus">🖥️ Perhatikan Ilustrasi Proses Mengoperasikan Komputer yang Ditampilkan Guru di Depan Kelas 🖥️ </div>
        </div>

        {/* PERTANYAAN & AREA INPUT JAWABAN */}
        <div style={styles.blokSoal} className="blok-soal-interaktif">
          <p style={styles.teksPertanyaan}>
            Berdasarkan ilustrasi yang ditampilkan guru, prediksikan <strong style={{ color: '#0369a1' }}>apa yang terjadi di dalam mesin sehingga ia tahu harus menyelakaan layar dulu, baru mengecek sistem, baru kemudian menampilkan aplikasi?</strong>
          </p>
          
          <div style={styles.selInput}>
            <span style={styles.tagKolom}>📌 Hasil Identifikasi Sebagai Hipotesis Sementara</span>
            <textarea 
              className="textarea-jawaban"
              style={{ ...styles.textarea, display: 'block' }} 
              placeholder="Tuliskan hasil identifikasi sebagai dugaan awalmu disini..."
              title="Berikan jawaban berdasarkan pemahaman awalmu, tidak ada penilaian benar atau salah disini 🥰"
              value={jawabanPrediksi}
              onChange={handleJawabanChange}
              onFocus={(e) => e.target.style.borderColor = '#0284c7'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
            <div 
              className="cetak-pdf-only" 
              style={{ 
                display: 'none', 
                padding: '14px',
                fontSize: '0.95rem',
                lineHeight: '1.6',
                color: '#1e293b',
                backgroundColor: '#ffffff',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                minHeight: '120px'
              }}
            >
              {jawabanPrediksi || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Siswa belum mengisi jawaban...</span>}
            </div>
          </div>
        </div>


        {/* 🚀 TRIGGER BUTTON (Sekarang sudah di dalam kotak putih, otomatis jadi ke tengah) */}
        <div style={{...styles.submitArea, width: '100%', display: 'flex', justifyContent: 'center'}} className="box-action-submit">
          <button 
            onClick={handleCetakDanKirim} 
            className="tombol-submit-lkpd1" 
            style={styles.buttonSubmit}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #172554 100%)';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 16px rgba(2, 132, 199, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #0284c7 0%, #1e3a8a 100%)';
              e.target.style.transform = 'translateY(0px)';
              e.target.style.boxShadow = '0 4px 6px -1px rgba(2, 132, 199, 0.3)';
            }}
            onMouseDown={(e) => e.target.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
          >
            🔒 Kunci Hasil Identifikasi, Kirim Kepada Guru & Unduh Hasil Identifikasi
          </button>
        </div>

      </div> {/* Tutup printable-area-lkpd1 */}

    </div>
  );
}