'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0c0c0c; }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: '#0c0c0c',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', sans-serif",
        color: '#fff',
        textAlign: 'center',
        padding: '40px 20px',
      }}>

        {/* Label */}
        <p style={{
          fontSize: '11px',
          fontWeight: '500',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#555',
          marginBottom: '32px',
        }}>
          Przerwa techniczna
        </p>

        {/* Main title */}
        <h1 style={{
          fontSize: 'clamp(36px, 7vw, 72px)',
          fontWeight: '300',
          letterSpacing: '-2px',
          lineHeight: '1.1',
          color: '#fff',
          marginBottom: '24px',
        }}>
          Wracamy<br />wkrótce{dots}
        </h1>

        {/* Divider */}
        <div style={{
          width: '40px',
          height: '1px',
          background: '#333',
          margin: '0 auto 32px',
        }} />

        {/* Description */}
        <p style={{
          fontSize: '14px',
          fontWeight: '400',
          color: '#555',
          marginBottom: '48px',
          lineHeight: '1.7',
        }}>
          Trwają prace techniczne. Tymczasem możesz mnie znaleźć tutaj:
        </p>

        {/* Link */}
        <a
          href="https://wikak.eu"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '14px 40px',
            border: '1px solid #333',
            color: '#fff',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: '500',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            transition: 'border-color 0.2s ease, color 0.2s ease',
            borderRadius: '2px',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = '#fff';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = '#333';
          }}
        >
          wikak.eu
        </a>

      </div>
    </>
  );
}
