import React from 'react';

const Logo = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{
        width: '34px',
        height: '34px',
        borderRadius: '8px',
        background: 'linear-gradient(135deg, #A78BFA 0%, #6D28D9 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 16px rgba(139, 92, 246, 0.45)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stylized Modern C / Hex Node Geometry */}
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <path d="M12 8L16 10.5V13.5L12 16L8 13.5V10.5L12 8Z" fill="#FFFFFF" fillOpacity="0.9"/>
        </svg>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
        <span style={{ 
          fontFamily: 'var(--font-display)', 
          fontWeight: '800', 
          fontSize: '1.28rem', 
          lineHeight: '1',
          color: '#FFFFFF',
          letterSpacing: '-0.03em'
        }}>
          Codisha
        </span>
        <span style={{ 
          fontFamily: 'var(--font-display)', 
          fontWeight: '500', 
          fontSize: '0.88rem', 
          lineHeight: '1',
          color: '#A78BFA',
          letterSpacing: '0.02em'
        }}>
          Labs
        </span>
      </div>
    </div>
  );
};

export default Logo;
