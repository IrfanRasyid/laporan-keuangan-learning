import React from 'react';
import { motion } from 'framer-motion';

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

export default function StrukturLaporan() {
  const TableRow = ({ label, detail, amount, isSubtotal, isTotal, isHeader, isNegative, indent }) => {
    let style = { padding: '0.75rem 1rem', borderBottom: '1px solid var(--color-bg-body)' };
    let textStyle = { color: 'var(--color-text-primary)' };
    
    if (isHeader) {
      style.background = 'var(--color-bg-body)';
      style.fontWeight = '600';
      textStyle.fontSize = '0.875rem';
    } else if (isTotal) {
      style.fontWeight = '600';
      style.background = 'var(--color-primary-light)';
      textStyle.color = 'var(--color-primary-dark)';
      style.borderTop = '2px solid var(--color-primary)';
    } else if (isSubtotal) {
      style.fontWeight = '500';
      style.background = 'var(--color-success-bg)';
      textStyle.color = 'var(--color-success)';
    }

    if (isNegative) textStyle.color = 'var(--color-danger)';
    if (indent) style.paddingLeft = '2.5rem';

    return (
      <tr style={style}>
        <td style={{ ...textStyle, width: '50%' }}>{label}</td>
        <td style={{ ...textStyle, textAlign: 'right', width: '25%' }}>{detail}</td>
        <td style={{ ...textStyle, textAlign: 'right', width: '25%' }}>{amount}</td>
      </tr>
    );
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', letterSpacing: '0.025em' }}>PT. Sejahtera — Income Statement</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>For the period ended 31 December 2023</p>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-body)', color: 'var(--color-text-secondary)', textAlign: 'left', fontWeight: '600' }}>
                <th style={{ padding: '1rem' }}>Keterangan</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Detail</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Jumlah</th>
              </tr>
            </thead>
            <tbody>
              <TableRow label="Revenues from Operation (Pendapatan)" isHeader />
              <TableRow label="Sales of Merchandise" indent amount="Rp xxx" />
              <TableRow label="Sales Discounts" indent amount="(Rp xx)" isNegative />
              <TableRow label="Sales Returns" indent amount="(Rp xx)" isNegative />
              <TableRow label="Total Revenues of Sales" isSubtotal amount="Rp xxx" />

              <TableRow label="Cost of Goods Sold (Harga Pokok Penjualan)" isHeader />
              <TableRow label="Beginning Inventory" indent detail="Rp xxx" />
              <TableRow label="Purchase" indent detail="Rp xxx" />
              <TableRow label="Freight in" indent detail="Rp xxx" />
              <TableRow label="Purchase Discount" indent detail="(Rp xx)" isNegative />
              <TableRow label="Goods available for sale" indent detail="Rp xxx" />
              <TableRow label="Ending Inventory" indent detail="(Rp xx)" isNegative />
              <TableRow label="Cost of Goods Sold" isSubtotal amount="(Rp xxx)" isNegative />

              <TableRow label="Gross Profit (Laba Kotor)" isTotal amount="Rp xxx" />

              <TableRow label="Operating Expenses (Beban Operasional)" isHeader />
              <TableRow label="Salary Expense" indent detail="Rp xxx" />
              <TableRow label="Advertising Expense" indent detail="Rp xxx" />
              <TableRow label="Maintenance Expense" indent detail="Rp xxx" />
              <TableRow label="Supplies Expense" indent detail="Rp xxx" />
              <TableRow label="Utility Expense" indent detail="Rp xxx" />
              <TableRow label="Total Operating Expenses" isSubtotal amount="(Rp xxx)" isNegative />

              <TableRow label="Operating Profit (Laba Operasional)" isTotal amount="Rp xxx" />

              <TableRow label="Other Revenues and Expenses" isHeader />
              <TableRow label="Interest Revenue" indent detail="Rp xxx" />
              <TableRow label="Other Revenue" indent detail="Rp xxx" />
              <TableRow label="Bank Charge" indent detail="(Rp xx)" isNegative />
              <TableRow label="Interest Expense" indent detail="(Rp xx)" isNegative />
              <TableRow label="Other Expense" indent detail="(Rp xx)" isNegative />
              <TableRow label="Total Other Revenue and Expense" isSubtotal amount="Rp xxx" />

              <TableRow label="Income before Tax (Laba Sebelum Pajak)" isTotal amount="Rp xxx" />
              <TableRow label="Tax Income (Pajak Penghasilan)" indent amount="(Rp xx)" isNegative />
              <tr style={{ fontWeight: '700', background: 'var(--color-primary-dark)', color: 'white' }}>
                <td colSpan={2} style={{ padding: '1rem' }}>Net Income After Tax (Laba Bersih)</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>Rp xxx</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
