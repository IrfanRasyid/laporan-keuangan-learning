import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

const questions = [
  {
    q: "Apa yang dimaksud dengan Laporan Laba Rugi (Income Statement)?",
    opts: ["Laporan yang mencatat aset dan kewajiban perusahaan", "Laporan yang menggambarkan pendapatan dan beban selama satu periode untuk menentukan laba atau rugi", "Laporan yang mencatat arus masuk dan keluar kas", "Laporan perubahan modal pemilik"],
    ans: 1,
    explain: "Laporan Laba Rugi adalah laporan keuangan yang melaporkan aktivitas perusahaan dengan memperhitungkan pendapatan dan beban selama satu periode untuk menentukan laba atau rugi."
  },
  {
    q: "Rumus Gross Profit (Laba Kotor) yang benar adalah...",
    opts: ["Total Penjualan + HPP", "Total Penjualan – HPP", "HPP – Beban Operasional", "Laba Operasional – Pajak"],
    ans: 1,
    explain: "Gross Profit = Total Revenues of Sales – Cost of Goods Sold (HPP). Gross Profit menunjukkan laba sebelum dikurangi beban operasional."
  },
  {
    q: "Manakah yang BUKAN termasuk unsur dalam Laporan Laba Rugi?",
    opts: ["Pendapatan (Revenue)", "Beban (Expense)", "Laba (Profit)", "Aset Tetap (Fixed Asset)"],
    ans: 3,
    explain: "Unsur-unsur dalam Laporan Laba Rugi adalah: Pendapatan, Beban, Laba, dan Rugi. Aset Tetap merupakan bagian dari Neraca (Balance Sheet), bukan Laporan Laba Rugi."
  },
  {
    q: "Jika Beginning Inventory = Rp 20 juta, Pembelian = Rp 50 juta, Freight In = Rp 5 juta, Purchase Discount = Rp 3 juta, maka Net Purchase adalah...",
    opts: ["Rp 52 juta", "Rp 72 juta", "Rp 75 juta", "Rp 48 juta"],
    ans: 0,
    explain: "Net Purchase = Purchase + Freight In – Purchase Discount = 50 + 5 – 3 = Rp 52 juta."
  },
  {
    q: "Operating Profit dihitung dengan cara...",
    opts: ["Gross Profit + Beban Operasional", "Gross Profit – Beban Operasional", "Pendapatan – Pajak", "Net Income + Pajak"],
    ans: 1,
    explain: "Operating Profit = Gross Profit – Operating Expenses. Ini adalah laba yang diperoleh dari kegiatan operasional utama perusahaan."
  },
  {
    q: "Mana saja yang termasuk dalam jenis Laporan Keuangan?",
    opts: ["Laporan Laba Rugi, Neraca, dan RKAP", "Laporan Laba Rugi, Neraca, dan Laporan Arus Kas", "Neraca, SPT, dan Laporan Laba Rugi", "Laporan Laba Rugi, Anggaran, dan Neraca"],
    ans: 1,
    explain: "Jenis laporan keuangan yang umum: Laporan Laba Rugi, Neraca, Laporan Arus Kas, Laporan Perubahan Ekuitas, dan Catatan Atas Laporan Keuangan (CaLK)."
  }
];

export default function Kuis() {
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [quizDone, setQuizDone] = useState(false);

  const q = questions[qIdx];
  const progress = ((qIdx) / questions.length) * 100;

  const handleAns = (i) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOpt(i);
    if (i === q.ans) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (qIdx < questions.length - 1) {
      setQIdx(i => i + 1);
      setAnswered(false);
      setSelectedOpt(null);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setQIdx(0);
    setScore(0);
    setAnswered(false);
    setSelectedOpt(null);
    setQuizDone(false);
  };

  if (quizDone) {
    const pct = score / questions.length;
    let msg = '';
    if (pct === 1) msg = 'Sempurna! Kamu benar-benar menguasai materi ini.';
    else if (pct >= 0.7) msg = 'Bagus! Kamu sudah memahami sebagian besar materi.';
    else msg = 'Terus belajar! Coba ulangi materi dan kerjakan kuis lagi.';

    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <Award size={64} color="var(--color-primary)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
          {score} / {questions.length}
        </h2>
        <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>{msg}</p>
        <button 
          onClick={resetQuiz}
          style={{ 
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
            padding: '0.75rem 1.5rem', background: 'var(--color-primary)', color: 'white',
            borderRadius: '9999px', fontWeight: '600', transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--color-primary-dark)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--color-primary)'}
        >
          <RotateCcw size={18} /> Ulangi Kuis
        </button>
      </motion.div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ height: '6px', background: 'var(--color-bg-body)', borderRadius: '9999px', overflow: 'hidden' }}>
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${progress}%` }} 
          style={{ height: '100%', background: 'var(--color-primary)' }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={qIdx}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-card" 
          style={{ padding: '2rem' }}
        >
          <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '1rem', fontWeight: '500' }}>
            Soal {qIdx + 1} dari {questions.length}
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', lineHeight: '1.5' }}>
            {q.q}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {q.opts.map((opt, i) => {
              let btnStyle = {
                padding: '1rem 1.25rem',
                border: '1px solid #cbd5e1',
                borderRadius: 'var(--border-radius-md)',
                background: 'var(--color-bg-card)',
                textAlign: 'left',
                fontSize: '0.95rem',
                transition: 'all 0.2s',
                cursor: answered ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              };

              if (answered) {
                if (i === q.ans) {
                  btnStyle.background = 'var(--color-success-bg)';
                  btnStyle.borderColor = 'var(--color-success)';
                  btnStyle.color = '#064e3b';
                  btnStyle.fontWeight = '500';
                } else if (i === selectedOpt) {
                  btnStyle.background = 'var(--color-danger-bg)';
                  btnStyle.borderColor = 'var(--color-danger)';
                  btnStyle.color = '#7f1d1d';
                } else {
                  btnStyle.opacity = 0.5;
                }
              }

              return (
                <button 
                  key={i} 
                  onClick={() => handleAns(i)} 
                  style={btnStyle}
                  onMouseEnter={(e) => { if(!answered) { e.target.style.background = 'var(--color-bg-body)'; e.target.style.borderColor = 'var(--color-primary)'; } }}
                  onMouseLeave={(e) => { if(!answered) { e.target.style.background = 'var(--color-bg-card)'; e.target.style.borderColor = '#cbd5e1'; } }}
                >
                  <span>{opt}</span>
                  {answered && i === q.ans && <CheckCircle2 size={18} color="var(--color-success)" />}
                  {answered && i === selectedOpt && i !== q.ans && <XCircle size={18} color="var(--color-danger)" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ 
                marginTop: '1.5rem', padding: '1rem', borderRadius: 'var(--border-radius-md)', 
                background: selectedOpt === q.ans ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
                color: selectedOpt === q.ans ? '#064e3b' : '#7f1d1d',
                fontSize: '0.95rem', lineHeight: '1.6'
              }}
            >
              <strong>{selectedOpt === q.ans ? 'Benar!' : 'Kurang tepat.'}</strong> {q.explain}
            </motion.div>
          )}

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
            {answered && (
              <button 
                onClick={handleNext}
                style={{ 
                  padding: '0.75rem 1.5rem', background: 'var(--color-primary)', color: 'white',
                  borderRadius: 'var(--border-radius-sm)', fontWeight: '500', transition: 'background 0.2s'
                }}
              >
                {qIdx < questions.length - 1 ? 'Soal Berikutnya →' : 'Lihat Hasil'}
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
