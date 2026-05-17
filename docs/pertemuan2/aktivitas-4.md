---
sidebar_position: 6
---

# Aktivitas 4 - Use of Texts

import React, { useState } from 'react';

export const Aktivitas4SintesisLengkap = () => {
  const [step, setStep] = useState(1);
  const [journal, setJournal] = useState({ hipotesis: '', temuan: '', kesimpulan: '' });

  // Ganti URL ini dengan link PDF aslimu
  // Jika file ada di folder static/pdf/materi.pdf, gunakan: "/pdf/materi.pdf"
  const pdfUrl = "https://drive.google.com/file/d/18MxMISU6Yx6Vv0QeQy455elwlNx8OoGs/preview";

  const boxStyle = {
    padding: '25px',
    border: '3px solid #e67e22',
    borderRadius: '15px',
    backgroundColor: 'var(--ifm-background-color)',
    marginTop: '20px'
  };

  const pdfContainerStyle = {
    width: '100%',
    height: '500px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    marginBottom: '20px',
    overflow: 'hidden'
  };

  return (
    <div style={boxStyle}>
      <h2 style={{ color: '#e67e22', textAlign: 'center' }}>📖 Aktivitas 4: Literasi & Sintesis</h2>
      
      {/* 1. BAGIAN BUKU DIGITAL (PDF) */}
      <div style={{ marginBottom: '30px' }}>
        <h4>📚 Buku Digital: Algoritma & Pemrograman</h4>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>
          Silakan baca materi di bawah ini sebelum mengisi jurnal refleksi.
        </p>
        <div style={pdfContainerStyle}>
          <iframe
            src={`${pdfUrl}#toolbar=0`}
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            title="Buku Digital"
          >
            <p>Browser kamu tidak mendukung iframe. <a href={pdfUrl}>Klik di sini untuk download PDF.</a></p>
          </iframe>
        </div>
      </div>

      <hr style={{ border: '0.5px solid #eee', marginBottom: '30px' }} />

      {/* 2. BAGIAN JURNAL REFLEKSI */}
      <div style={{ padding: '15px', backgroundColor: '#fff9f4', borderRadius: '10px' }}>
        <h4>📓 Jurnal Refleksi Siswa</h4>
        
        {step === 1 && (
          <div>
            <p><b>Tahap 1: Hipotesis Sementara</b> (Apa dugaan awalmu?)</p>
            <textarea 
              style={{ width: '100%', minHeight: '100px', padding: '10px' }}
              value={journal.hipotesis}
              onChange={(e) => setJournal({...journal, hipotesis: e.target.value})}
            />
            <button onClick={() => setStep(2)} style={{ marginTop: '10px', float: 'right' }}>Lanjut →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p><b>Tahap 2: Temuan</b> (Apa hal baru yang kamu temukan di PDF ini?)</p>
            <textarea 
              style={{ width: '100%', minHeight: '100px', padding: '10px' }}
              value={journal.temuan}
              onChange={(e) => setJournal({...journal, temuan: e.target.value})}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <button onClick={() => setStep(1)}>← Kembali</button>
              <button onClick={() => setStep(3)}>Lanjut →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p><b>Tahap 3: Kesimpulan Akhir</b> (Hubungkan semuanya untuk presentasi)</p>
            <textarea 
              style={{ width: '100%', minHeight: '100px', padding: '10px' }}
              value={journal.kesimpulan}
              onChange={(e) => setJournal({...journal, kesimpulan: e.target.value})}
            />
            <button onClick={() => setStep(1)} style={{ marginTop: '10px' }}>Ulang dari Tahap 1</button>
          </div>
        )}
      </div>
    </div>
  );
};

<Aktivitas4SintesisLengkap />

