import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
};

const formulas = [
  "Gross Profit = Total Revenues of Sales – Cost of Goods Sold",
  "Net Purchase = Purchase + Freight In – Purchase Discount – Purchase Return",
  "Goods Available for Sale = Beginning Inventory + Net Purchase",
  "Cost of Goods Sold = Goods Available for Sale – Ending Inventory",
  "Operating Profit = Gross Profit – Operating Expenses",
  "Income before Tax = Operating Profit ± Total Other Revenue/Expense",
  "Net Income After Tax = Income Before Tax – Tax Income"
];

function fmt(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export default function RumusKalkulator() {
  const [sales, setSales] = useState(100000000);
  const [cogs, setCogs] = useState(60000000);
  const [opex, setOpex] = useState(15000000);
  const [taxPct, setTaxPct] = useState(25);

  const gross = sales - cogs;
  const op = gross - opex;
  const tax = (op * taxPct) / 100;
  const net = op - tax;

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-blue">Rumus Utama</span>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Rumus-Rumus Penting</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {formulas.map((f, i) => (
            <div key={i} style={{ 
              padding: '1rem', 
              background: 'var(--color-primary-light)', 
              borderLeft: '4px solid var(--color-primary)', 
              borderRadius: '0 var(--border-radius-md) var(--border-radius-md) 0',
              color: 'var(--color-primary-dark)',
              fontWeight: '500',
              fontSize: '0.875rem'
            }}>
              {f}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ padding: '1.5rem' }}>
        <span className="badge badge-teal">Simulasi</span>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Kalkulator Laba Rugi</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total Penjualan (Rp)', value: sales, set: setSales },
            { label: 'HPP / COGS (Rp)', value: cogs, set: setCogs },
            { label: 'Beban Operasional (Rp)', value: opex, set: setOpex },
            { label: 'Pajak (%)', value: taxPct, set: setTaxPct, max: 100 }
          ].map((input, idx) => (
            <div key={idx}>
              <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>
                {input.label}
              </label>
              <input 
                type="number" 
                value={input.value} 
                onChange={(e) => input.set(Number(e.target.value))}
                max={input.max}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--border-radius-sm)',
                  border: '1px solid #cbd5e1',
                  background: 'var(--color-bg-card)',
                  outline: 'none',
                  fontSize: '1rem',
                  transition: 'border-color 0.2s',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
              />
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--color-bg-body)', padding: '1.5rem', borderRadius: 'var(--border-radius-md)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.5rem' }}>Hasil Perhitungan</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Total Penjualan</span>
              <span style={{ fontWeight: '500' }}>{fmt(sales)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>HPP</span>
              <span style={{ fontWeight: '500', color: 'var(--color-danger)' }}>({fmt(cogs)})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', fontWeight: '600', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
              <span>Gross Profit</span>
              <span style={{ color: 'var(--color-success)' }}>{fmt(gross)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Beban Operasional</span>
              <span style={{ fontWeight: '500', color: 'var(--color-danger)' }}>({fmt(opex)})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', fontWeight: '600', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
              <span>Operating Profit</span>
              <span style={{ color: 'var(--color-success)' }}>{fmt(op)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Pajak {taxPct}%</span>
              <span style={{ fontWeight: '500', color: 'var(--color-danger)' }}>({fmt(tax)})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', marginTop: '0.5rem', fontWeight: '700', fontSize: '1.125rem', background: 'var(--color-primary-light)', borderRadius: 'var(--border-radius-sm)', color: 'var(--color-primary-dark)' }}>
              <span>Net Income</span>
              <span>{fmt(net)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
