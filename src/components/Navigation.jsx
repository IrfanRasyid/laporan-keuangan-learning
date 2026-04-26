import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PieChart, LayoutTemplate, Calculator, GraduationCap } from 'lucide-react';

const navItems = [
  { id: 'pengantar', label: 'Pengantar', icon: BookOpen },
  { id: 'unsur', label: 'Unsur-Unsur', icon: PieChart },
  { id: 'struktur', label: 'Struktur Laporan', icon: LayoutTemplate },
  { id: 'rumus', label: 'Rumus', icon: Calculator },
  { id: 'kuis', label: 'Kuis', icon: GraduationCap },
];

export default function Navigation({ activeSection, setActiveSection }) {
  return (
    <nav className="glass-panel" style={{
      display: 'flex', gap: '8px', flexWrap: 'wrap', padding: '0.75rem', marginBottom: '2rem',
      justifyContent: 'center', position: 'sticky', top: '1rem', zIndex: 50
    }}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            style={{
              position: 'relative',
              padding: '0.6rem 1.2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              borderRadius: '9999px',
              color: isActive ? 'var(--color-primary-dark)' : 'var(--color-text-secondary)',
              fontWeight: isActive ? '600' : '500',
              fontSize: '0.875rem',
              transition: 'color 0.2s ease'
            }}
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                style={{
                  position: 'absolute', inset: 0,
                  backgroundColor: 'var(--color-primary-light)',
                  borderRadius: '9999px', zIndex: -1
                }}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon size={16} />
            <span style={{ display: 'none', '@media (minWidth: 640px)': { display: 'inline' } }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
