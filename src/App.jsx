import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReactPage1 from './ReactPage1';
import ReactPage2 from './ReactPage2';

function App() {
  const [currentSection, setCurrentSection] = useState(1);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <nav style={{ 
        background: '#040b14', 
        padding: '12px 28px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid #1e293b' 
      }}>
        
        {/* LEFT SIDE*/}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <div style={{
            background: 'rgba(74, 158, 255, 0.1)',
            border: '1px solid rgba(74, 158, 255, 0.2)',
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: 12,
            color: '#94a3b8',
            fontFamily: 'monospace',
          }}>
            {t('nav.createdBy')} <span style={{ color: '#4a9eff', fontWeight: 'bold'}}><a 
              href="https://instagram.com/enesecee" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ 
                color: '#4a9eff', 
                fontWeight: 'bold', 
                textDecoration: 'none', 
                cursor: 'pointer' 
              }}
            >
              Enes Ece
            </a></span>
          </div>
        </div>

        {/* CENTER */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button 
            onClick={() => setCurrentSection(1)}
            style={{ 
              color: currentSection === 1 ? '#61DAFB' : '#94a3b8', 
              cursor: 'pointer', 
              background: 'none', 
              border: 'none', 
              fontSize: '15px',
              fontWeight: currentSection === 1 ? '600' : '400'
            }}
          >
            {t('nav.part1')}
          </button>
          <button 
            onClick={() => setCurrentSection(2)}
            style={{ 
              color: currentSection === 2 ? '#61DAFB' : '#94a3b8', 
              cursor: 'pointer', 
              background: 'none', 
              border: 'none', 
              fontSize: '15px',
              fontWeight: currentSection === 2 ? '600' : '400'
            }}
          >
            {t('nav.part2')}
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div style={{ flex: 1, display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button 
            onClick={() => changeLanguage('tr')}
            style={{
              padding: '4px 10px', borderRadius: '6px', border: `1px solid ${i18n.language === 'tr' ? '#61DAFB' : '#334155'}`,
              background: i18n.language === 'tr' ? '#61DAFB22' : 'transparent', color: i18n.language === 'tr' ? '#61DAFB' : '#64748b',
              cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', transition: 'all 0.2s'
            }}
          >
            TR
          </button>
          <button 
            onClick={() => changeLanguage('en')}
            style={{
              padding: '4px 10px', borderRadius: '6px', border: `1px solid ${i18n.language === 'en' ? '#61DAFB' : '#334155'}`,
              background: i18n.language === 'en' ? '#61DAFB22' : 'transparent', color: i18n.language === 'en' ? '#61DAFB' : '#64748b',
              cursor: 'pointer', fontSize: '12px', fontWeight: 'bold', transition: 'all 0.2s'
            }}
          >
            EN
          </button>
        </div>
      </nav>


      {currentSection === 1 ? <ReactPage1 /> : <ReactPage2 />}
    </div>
  );
}

export default App;