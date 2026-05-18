import React, { useState, useEffect } from 'react';

export default function InteractiveLKPD4() {
  // ==========================================
  // 1. INITIAL STATE & STORAGE MANAGEMENT
  // ==========================================
  const [kelompok, setKelompok] = useState({ namaTim: '', kelas: '' });
  
  const [kolomH1, setKolomH1] = useState({ temuan: '', teknis: '', analogi: '' });
  const [kolomH2, setKolomH2] = useState({ temuan: '', teknis: '', analogi: '' });
  const [kolomH3, setKolomH3] = useState({ temuan: '', teknis: '', analogi: '' });
  const [kolomH4, setKolomH4] = useState({ temuan: '', teknis: '', analogi: '' });
  const [kolomH5, setKolomH5] = useState({ temuan: '', teknis: '', analogi: '' });

  const [kesimpulanAkhir, setKesimpulanAkhir] = useState('');

  // Lifecycle: Ambil Data Otomatis
  useEffect(() => {
    const savedKelompok = localStorage.getItem('act4_kelompok');
    const savedCH1 = localStorage.getItem('act4_ch1');
    const savedCH2 = localStorage.getItem('act4_ch2');
    const savedCH3 = localStorage.getItem('act4_ch3');
    const savedCH4 = localStorage.getItem('act4_ch4');
    const savedCH5 = localStorage.getItem('act4_ch5');
    const savedKesimpulan = localStorage.getItem('act4_kesimpulan');

    if (savedKelompok) setKelompok(JSON.parse(savedKelompok));
    if (savedCH1) setKolomH1(JSON.parse(savedCH1));
    if (savedCH2) setKolomH2(JSON.parse(savedCH2));
    if (savedCH3) setKolomH3(JSON.parse(savedCH3));
    if (savedCH4) setKolomH4(JSON.parse(savedCH4));
    if (savedCH5) setKolomH5(JSON.parse(savedCH5));
    if (savedKesimpulan) setKesimpulanAkhir(savedKesimpulan);
  }, []);

  const autoSave = (key, data) => {
    localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
  };

  const handleKelompokChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...kelompok, [name]: value };
    setKelompok(updated);
    autoSave('act4_kelompok', updated);
  };

  const handleKolomChange = (id, field, value, e) => {
    // Auto-resize untuk UI Web
    if (e && e.target) {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px";
    }

    let updated;
    if (id === 1) { updated = { ...kolomH1, [field]: value }; setKolomH1(updated); autoSave('act4_ch1', updated); }
    if (id === 2) { updated = { ...kolomH2, [field]: value }; setKolomH2(updated); autoSave('act4_ch2', updated); }
    if (id === 3) { updated = { ...kolomH3, [field]: value }; setKolomH3(updated); autoSave('act4_ch3', updated); }
    if (id === 4) { updated = { ...kolomH4, [field]: value }; setKolomH4(updated); autoSave('act4_ch4', updated); }
    if (id === 5) { updated = { ...kolomH5, [field]: value }; setKolomH5(updated); autoSave('act4_ch5', updated); }
  };

  const handleKesimpulanChange = (e) => {
    setKesimpulanAkhir(e.target.value);
    autoSave('act4_kesimpulan', e.target.value);
    
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  // ==========================================
  // 2. DOUBLE-ACTION: DOWNLOAD & UPLOAD DRIVE
  // ==========================================
  const handleCetakDanKirim = async () => {
    const tombol = document.querySelector('.tombol-submit-lkpd4');
    const teksAsli = tombol.innerHTML;
    tombol.innerHTML = "⏳ Mengunggah Berkas Hasil Pengayaan ke Drive Guru...";
    tombol.disabled = true;

    // --- 🚀 [Mekanisme Tukar DOM Anti-Potong] ---
    const semuaInputWeb = document.querySelectorAll('.input-web-lkpd4');
    const semuaTeksPdf = document.querySelectorAll('.teks-pdf-lkpd4');
    const semuaTextareaWeb = document.querySelectorAll('.textarea-web-lkpd4');
    const semuaTextareaPdf = document.querySelectorAll('.textarea-pdf-lkpd4');

    semuaInputWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTeksPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));
    semuaTextareaWeb.forEach(el => el.style.setProperty('display', 'none', 'important'));
    semuaTextareaPdf.forEach(el => el.style.setProperty('display', 'block', 'important'));

    const namaFile = `LKPD4_TextUse_Kelas_${kelompok.kelas || 'Kosong'}_Kelompok_${kelompok.namaTim || 'TanpaNama'}.pdf`;
    const jembatanAppsScriptURL = "https://script.google.com/macros/s/AKfycbxPoQS0tYa0wBWxdfeMOJg1Gp-olqsoW4vEmsZKZwMHOWt2RZ0NXOJ63Dxttbd1axYN/exec";

    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById('printable-area-lkpd4');

    const opsiCetak = {
      margin:       [12, 12, 12, 12],
      filename:     namaFile,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false, windowWidth: 1200 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' },
      pagebreak:    { mode: ['css', 'legacy'], avoid: ['.box-form-identitas', '.blok-soal-interaktif', '.box-interaktif-feedback'] }
    };

    html2pdf().set(opsiCetak).from(element).outputPdf('datauristring').then(async (pdfDataUri) => {
      const base64Clean = pdfDataUri.split(',')[1];
      const payload = { namaTim: kelompok.namaTim, kelas: kelompok.kelas, filename: namaFile, pdfBase64: base64Clean };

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

      html2pdf().set(opsiCetak).from(element).save().then(() => {
        // --- 🔄 [Reset DOM] ---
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
// 3. STYLE DEFINITIONS (PERBAIKAN LEBAR PRINTABLE AREA)
// ==========================================
const styles = {
  container: { 
    fontFamily: '"Segoe UI", Roboto, Arial, sans-serif', 
    backgroundColor: '#f8fafc', 
    padding: '20px', 
    color: '#334155' 
  },
  
  // SUNTIKKAN KODE INI AGAR TAMPILAN TIDAK TERLALU LEBAR DI WEB SCREEN
  printableArea: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '35px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
      maxWidth: '1000px',
      margin: '0 auto',
      border: '1px solid #e2e8f0',
    },
  
  headerBox: { textAlign: 'center', marginBottom: '30px', background: 'linear-gradient(135deg, #1e3a8a 0%, #0369a1 100%)', padding: '30px 20px', borderRadius: '12px', color: '#ffffff' },
  badgeAktivitas: { backgroundColor: '#e0f2fe', color: '#0369a1', padding: '6px 16px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '700', display: 'inline-block', marginBottom: '15px' },
  h2: { margin: '0 0 10px 0', fontSize: '1.7rem', fontWeight: '800' },
  h3: { margin: '0', fontSize: '1.1rem', fontWeight: '400', color: '#bfdbfe' },
  dividerLine: { background: 'linear-gradient(to right, #0369a1, #0d9488)', height: '4px', borderRadius: '2px', width: '100%', marginTop: '15px' },
  
  boxForm: { backgroundColor: '#f1f5f9', padding: '20px', borderRadius: '12px', marginBottom: '25px', border: '1px solid #cbd5e1', pageBreakInside: 'avoid' },
  subSeksiJudul: { fontSize: '1.1rem', fontWeight: '700', color: '#1e3a8a', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' },
  barisFlex: { display: 'flex', gap: '20px', marginBottom: '15px', flexWrap: 'wrap' },
  itemField: { flex: '1', minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.9rem', fontWeight: '600', color: '#475569' },
  input: { padding: '10px 14px', borderRadius: '8px', border: '2px solid #cbd5e1', fontSize: '0.95rem', outline: 'none', backgroundColor: '#ffffff', width: '100%', boxSizing: 'border-box' },
  teksPdfBox: { display: 'none', padding: '10px 14px', borderRadius: '8px', border: '2px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '0.95rem', color: '#1e293b', lineHeight: '1.5' },
  
  blokSoal: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px', marginBottom: '25px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', pageBreakInside: 'avoid' },
  tabelTigaKolom: { display: 'flex', gap: '15px', flexWrap: 'wrap' },
  selInput: { flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' },
  tagKolom: { fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px', display: 'block', color: '#475569' },
  textarea: { width: '100%', minHeight: '85px', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', resize: 'none' },
  textareaPdf: { display: 'none', padding: '12px', borderRadius: '6px', border: '2px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '0.9rem', color: '#1e293b', lineHeight: '1.5', whiteSpace: 'pre-wrap', wordBreak: 'break-word', minHeight: '85px' },
  
  feedbackBox: { backgroundColor: '#f0fdf4', color: '#115e59', borderLeft: '5px solid #0d9488', borderRadius: '0 12px 12px 0', textAlign: 'left', padding: '20px', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '25px', pageBreakInside: 'avoid' },
  submitArea: { display: 'flex', justifyContent: 'center', marginTop: '30px' },
  buttonSubmit: { background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)', color: '#ffffff', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 14px rgba(13, 148, 136, 0.3)', transition: 'all 0.2s' }
};

  return (
    <div style={styles.container} className="container-lkpd-interaktif">
      
      <div id="printable-area-lkpd4" style={styles.printableArea} className="sub-area-cetak">
        
        {/* HEADER LKPD */}
        <div style={styles.headerBox}>
          <span style={styles.badgeAktivitas}>Aktivitas Pengayaan (Use of Text)</span>
          <h2 style={styles.h2}>LEMBAR KERJA PESERTA DIDIK DIGITAL (LKPD-D)</h2>
          <h3 style={styles.h3}>Aktivitas 4: Sinkronisasi Temuan Eksperimen, Teori Modul, dan Formulasi Analogi</h3>
          <div style={styles.dividerLine}></div>
        </div>

        {/* IDENTITAS TIM */}
        <div style={styles.boxForm}>
          <div style={styles.subSeksiJudul}>👥 Identitas Tim Kerja Kelompok</div>
          <div style={styles.barisFlex}>
            <div style={styles.itemField}>
              <label style={styles.label}>Nama Kelompok / Tim :</label>
              <input 
                type="text" 
                name="namaTim" 
                className="input-web-lkpd4"
                style={styles.input}
                placeholder="Ketik nama kelompok..." 
                value={kelompok.namaTim} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#0369a1'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd4" style={styles.teksPdfBox}>
                {kelompok.namaTim || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
            <div style={styles.itemField}>
              <label style={styles.label}>Kelas :</label>
              <input 
                type="text" 
                name="kelas" 
                className="input-web-lkpd4"
                style={styles.input}
                placeholder="Ketik kelas..." 
                value={kelompok.kelas} 
                onChange={handleKelompokChange} 
                onFocus={(e) => e.target.style.borderColor = '#0369a1'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
              <div className="teks-pdf-lkpd4" style={styles.teksPdfBox}>
                {kelompok.kelas || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi</span>}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.feedbackBox}>
          💡 <strong>Pengantar Analisis:</strong> Kalian telah melihat sendiri bagaimana Python bekerja, menyimpan data, bahkan "marah" saat tipe datanya dicampur. Sekarang, mari kita formulasikan temuan tersebut agar siap dikomunikasikan!
        </div>

        {/* KOLOM PENEMUAN 1-5 */}
        {[
          { id: 1, color: '#0ea5e9', title: '1: Algoritma Sistem PO Janis', data: kolomH1 },
          { id: 2, color: '#10b981', title: '2: Penentuan Tipe Data & Variabel', data: kolomH2 },
          { id: 3, color: '#8b5cf6', title: '3: Perbedaan Struktur Kontrol Program', data: kolomH3 },
          { id: 4, color: '#ef4444', title: '4: Strategi Keamanan Sistem Otomatis', data: kolomH4 },
          { id: 5, color: '#f97316', title: '5: Klasifikasi Jenis Data Mentah', data: kolomH5 }
        ].map((item) => (
          <div key={item.id} style={{ ...styles.blokSoal, borderColor: item.color }}>
            <div style={{ padding: '10px 15px', background: item.color, color: 'white', fontWeight: 'bold', borderRadius: '8px 8px 0 0', marginBottom: '15px' }}>
              📊 KOLOM PENEMUAN {item.title}
            </div>
            <div style={styles.tabelTigaKolom}>
              {['temuan', 'teknis', 'analogi'].map((field) => (
                <div key={field} style={styles.selInput}>
                  <span style={styles.tagKolom}>
                    {field === 'temuan' ? '🔍 Temuan Eksperimen' : field === 'teknis' ? '📕 Teori Buku PDF' : '🗣️ Analogi Sehari-hari'}
                  </span>
                  <textarea 
                    className="textarea-web-lkpd4"
                    style={styles.textarea}
                    placeholder="Ketik di sini..."
                    value={item.data[field]}
                    onChange={(e) => handleKolomChange(item.id, field, e.target.value, e)}
                    onFocus={(e) => e.target.style.borderColor = item.color}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                  <div className="textarea-pdf-lkpd4" style={styles.textareaPdf}>
                    {item.data[field] || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi...</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* KESIMPULAN AKHIR */}
        <div style={{ ...styles.blokSoal, borderColor: '#0f766e', marginTop: '35px' }}>
          <div style={{ padding: '10px 15px', background: '#0f766e', color: 'white', fontWeight: 'bold', borderRadius: '8px 8px 0 0', marginBottom: '15px' }}>
            📝 KOLOM KESIMPULAN AKHIR: Rangkuman Komprehensif Berpikir Komputasional
          </div>
          <p style={{ fontSize: '0.9rem', marginBottom: '15px', color: '#1e293b', fontStyle: 'italic' }}>
            Buatlah kesimpulan mengenai pentingnya algoritma, tipe data, variabel, dan operator dalam efisiensi sistem!
          </p>
          <div style={{ ...styles.selInput, backgroundColor: '#ffffff' }}>
            <textarea 
              className="textarea-web-lkpd4"
              style={{ ...styles.textarea, minHeight: '150px' }}
              placeholder="Tuliskan kesimpulan reflektif kelompok kalian secara mendalam..."
              value={kesimpulanAkhir}
              onChange={handleKesimpulanChange}
              onFocus={(e) => e.target.style.borderColor = '#0f766e'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
            <div className="textarea-pdf-lkpd4" style={{ ...styles.textareaPdf, minHeight: '150px' }}>
              {kesimpulanAkhir || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Belum diisi...</span>}
            </div>
          </div>
        </div>
      </div>

      {/* SUBMIT BUTTON */}
      <div style={styles.submitArea}>
        <button 
          onClick={handleCetakDanKirim} 
          className="tombol-submit-lkpd4"
          style={styles.buttonSubmit}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(13, 148, 136, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0px)';
            e.target.style.boxShadow = '0 4px 14px rgba(13, 148, 136, 0.3)';
          }}
        >
          🔒 Kunci Hasil Analisis Teks, Kirim ke Drive Guru & Unduh PDF
        </button>
      </div>
    </div>
  );
}