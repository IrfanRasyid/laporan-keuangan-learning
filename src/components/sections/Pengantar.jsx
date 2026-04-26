import React from 'react';
import { motion } from 'framer-motion';
import { Target, Calendar, CheckCircle2, FileText, Layers } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
};

export default function Pengantar() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(135deg, var(--color-primary-dark), #4f46e5)', color: 'white' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '0.75rem' }}>Laporan Laba Rugi (Income Statement)</h1>
        <p style={{ opacity: 0.9, lineHeight: '1.6', fontSize: '1rem', maxWidth: '800px' }}>
          Laporan keuangan yang digunakan untuk melaporkan aktivitas perusahaan dengan memperhitungkan pendapatan dan beban selama satu periode untuk menentukan laba atau rugi.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--color-primary-light)', borderRadius: '12px', color: 'var(--color-primary-dark)' }}>
            <Target size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Fungsi utama</div>
            <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>Mengukur Kinerja</div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--color-success-bg)', borderRadius: '12px', color: 'var(--color-success)' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Periode pelaporan</div>
            <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-text-primary)' }}>Per Tahun / Bulanan</div>
          </div>
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-blue">Pengertian</span>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>Apa itu Laporan Keuangan?</h2>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
          Catatan informasi keuangan suatu perusahaan atau organisasi yang dibuat dalam periode tertentu. Digunakan untuk menggambarkan kinerja keuangan perusahaan.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-teal">Fungsi</span>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.25rem' }}>Fungsi Laporan Keuangan</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { title: 'Bukti valid pemantauan keuangan', desc: 'Sebagai dokumen resmi yang menggambarkan kondisi keuangan perusahaan secara aktual.' },
            { title: 'Dasar strategi dan perencanaan', desc: 'Digunakan untuk mengatur strategi dan merencanakan langkah-langkah bisnis selanjutnya.' },
            { title: 'Informasi bagi pemangku kepentingan', desc: 'Memberikan gambaran kinerja keuangan kepada pemilik, investor, karyawan, dan kreditor.' }
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ marginTop: '0.25rem', color: 'var(--color-primary)' }}><CheckCircle2 size={20} /></div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '0.25rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-amber">Jenis Laporan</span>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Jenis-Jenis Laporan Keuangan</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {['Laporan Laba Rugi', 'Neraca', 'Laporan Arus Kas', 'Lap. Perubahan Ekuitas', 'Catatan Atas Laporan Keuangan (CaLK)'].map((tag, i) => (
            <span key={i} style={{ padding: '0.5rem 1rem', background: 'var(--color-bg-body)', border: 'var(--border-light)', borderRadius: '9999px', fontSize: '0.875rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={14} /> {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
