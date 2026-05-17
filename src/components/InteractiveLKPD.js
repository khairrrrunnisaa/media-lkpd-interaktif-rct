/* kode React pembungkus PDF menggunakan metode Dynamic Import */
import React, { useRef, useEffect, useState } from 'react';

export default function InteractiveLKPD({ children, judulLkpd }) {
  const areaCetakRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Kunci unik untuk menyimpan data di localStorage berdasarkan judul LKPD
  const STORAGE_KEY = `lkpd_state_${judulLkpd.replace(/\s+/g, '_')}`;

  useEffect(() => {
    // 1. KETIKA HALAMAN DI-RESTART: Ambil data lama dari localStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Kembalikan isi data ke semua elemen input dan textarea di dalam kontainer
        Object.keys(parsedData).forEach((id) => {
          const elemen = document.getElementById(id);
          if (elemen) {
            elemen.value = parsedData[id];
          }
        });
      } catch (e) {
        console.error("Gagal memuat data cadangan:", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // 2. KETIKA SISWA MENGETIK: Simpan perubahan data secara otomatis
  const handleAutoSave = (e) => {
    const target = e.target;
    // Kita hanya menyimpan elemen yang memiliki atribut 'id' unik
    if (target.id && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
      const savedData = localStorage.getItem(STORAGE_KEY);
      const currentData = savedData ? JSON.parse(savedData) : {};
      
      currentData[target.id] = target.value;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
    }
  };

  const handleUnduhPDF = async () => {
    const html2pdf = (await import('html2pdf.js')).default;
    const elemen = areaCetakRef.current;

    const opsiKonfigurasi = {
      margin:       [15, 12, 15, 12],
      filename:     `LKPD_${judulLkpd}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opsiKonfigurasi).from(elemen).save();
  };

  return (
    // Kita tangkap event onChange di kontainer utama agar menghemat performa (Event Delegation)
    <div onChange={handleAutoSave}>
      <div ref={areaCetakRef} style={{ padding: '10px', backgroundColor: '#ffffff', color: '#2d3748' }}>
        {children}
      </div>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button 
          onClick={handleUnduhPDF}
          style={{
            backgroundColor: '#dd6b20',
            color: 'white',
            padding: '12px 30px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}
        >
          📥 Unduh Hasil Pekerjaan LKPD (PDF)
        </button>
      </div>
    </div>
  );
}