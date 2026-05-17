import React, { useState, useEffect } from 'react';

export const DashboardRiwayat = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('riwayat_belajar') || '[]');
    setLogs(data);
  }, []);

  const eksporData = () => {
    let csv = "Nama,Kelas,Waktu,Aktivitas,Hasil,Jawaban\n";
    logs.forEach(log => {
      csv += `${log.nama},${log.kelas},${log.waktu},${log.aktivitas},${log.hasil},"${log.jawaban.replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `Laporan_LKPD_${localStorage.getItem('siswa_nama')}.csv`);
    a.click();
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <button onClick={eksporData} style={{ padding: '10px 20px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginBottom: '20px' }}>
        📥 Unduh Semua Jawaban (CSV)
      </button>

      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Aktivitas</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Status</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Waktu</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={i}>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{log.aktivitas}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{log.hasil === 'benar' ? '✅ Berhasil' : '❌ Salah'}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{log.waktu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

<DashboardRiwayat />