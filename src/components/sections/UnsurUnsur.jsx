import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown } from 'lucide-react';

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

export default function UnsurUnsur() {
  const unsur = [
    {
      id: 'pendapatan',
      title: 'Pendapatan (Revenue / Income)',
      desc: 'Penghasilan yang diperoleh perusahaan dari kegiatan utama maupun sampingan, seperti penjualan barang dagangan, pendapatan jasa, atau pendapatan bunga.',
      icon: ArrowUpRight,
      color: 'var(--color-success)',
      bg: 'var(--color-success-bg)'
    },
    {
      id: 'beban',
      title: 'Beban (Expense)',
      desc: 'Pengeluaran yang terjadi dalam rangka menghasilkan pendapatan, seperti beban gaji, iklan, utilitas, dan harga pokok penjualan.',
      icon: ArrowDownRight,
      color: '#b45309', // amber 700
      bg: 'var(--color-warning-bg)'
    },
    {
      id: 'laba',
      title: 'Laba (Profit)',
      desc: 'Selisih positif antara pendapatan dan beban. Artinya perusahaan berhasil menghasilkan keuntungan dalam periode tersebut.',
      icon: TrendingUp,
      color: 'var(--color-primary-dark)',
      bg: 'var(--color-primary-light)'
    },
    {
      id: 'rugi',
      title: 'Rugi (Loss)',
      desc: 'Selisih negatif antara pendapatan dan beban. Artinya pengeluaran perusahaan melebihi pendapatannya dalam periode tersebut.',
      icon: TrendingDown,
      color: 'var(--color-danger)',
      bg: 'var(--color-danger-bg)'
    }
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-blue">Komponen</span>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Unsur-Unsur dalam Laporan Laba Rugi</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {unsur.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={item.id}
                whileHover={{ scale: 1.02 }}
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--border-radius-md)',
                  background: 'var(--color-bg-body)',
                  border: '1px solid transparent',
                  transition: 'all 0.2s ease',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = item.color}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.5rem', background: item.bg, color: item.color, borderRadius: '8px' }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{item.title}</h3>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', background: 'linear-gradient(to right, var(--color-success-bg), var(--color-primary-light))', border: 'none' }}>
        <span className="badge badge-teal">Tujuan</span>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem', color: 'var(--color-text-primary)' }}>Tujuan Laporan Laba Rugi</h2>
        <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: '1.8' }}>
          Tujuan dari dibuatnya laporan laba rugi perusahaan dagang adalah untuk <strong style={{ color: 'var(--color-primary-dark)' }}>mengukur kinerja keuangan</strong> dan sebagai <strong style={{ color: 'var(--color-primary-dark)' }}>bahan evaluasi manajemen</strong> dalam mengambil keputusan bisnis.
        </p>
      </motion.div>

    </motion.div>
  );
}
