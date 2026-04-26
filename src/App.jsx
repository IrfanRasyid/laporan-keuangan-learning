import { useState } from 'react';
import Navigation from './components/Navigation';
import Pengantar from './components/sections/Pengantar';
import UnsurUnsur from './components/sections/UnsurUnsur';
import StrukturLaporan from './components/sections/StrukturLaporan';
import RumusKalkulator from './components/sections/RumusKalkulator';
import Kuis from './components/sections/Kuis';

function App() {
  const [activeSection, setActiveSection] = useState('pengantar');

  const renderSection = () => {
    switch (activeSection) {
      case 'pengantar': return <Pengantar />;
      case 'unsur': return <UnsurUnsur />;
      case 'struktur': return <StrukturLaporan />;
      case 'rumus': return <RumusKalkulator />;
      case 'kuis': return <Kuis />;
      default: return <Pengantar />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '800px', padding: '1rem 0 4rem 0' }}>
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
        
        <main>
          {renderSection()}
        </main>
        
        <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
          <p>© {new Date().getFullYear()} Pembelajaran Interaktif. Didesain dengan Antigravity.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
