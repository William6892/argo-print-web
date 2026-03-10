import React from 'react';

const Hero = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="inicio" style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0.6) 100%), url(/images/hero-bg.jpg) center/cover no-repeat',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '5rem 2rem 5rem',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '820px', width: '100%' }}>
        <span style={{
          display: 'inline-block',
          padding: '0.5rem 1.35rem',
          background: 'rgba(183, 14, 23, 0.18)',
          color: '#b70e17',
          borderRadius: '50px',
          fontSize: '0.8rem',
          fontWeight: 600,
          letterSpacing: '3.5px',
          textTransform: 'uppercase',
          marginBottom: '1.75rem',
          border: '1px solid rgba(183, 14, 23, 0.3)',
          animation: 'fadeInUp 0.7s var(--ease-smooth) 0.15s both'
        }}>
          Impresión 3D en Bogotá
        </span>
        <h1 style={{
          fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
          margin: '0 0 1.25rem',
          lineHeight: 1.1,
          color: '#fff',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          animation: 'fadeInUp 0.7s var(--ease-smooth) 0.3s both'
        }}>
          TRANSFORMAMOS TUS IDEAS EN{' '}
          <span style={{ color: '#b70e17', position: 'relative', display: 'inline-block' }}>
            REALIDAD
          </span>
        </h1>
        <p style={{
          fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
          margin: '0 0 2.5rem',
          color: '#b8b8b8',
          fontWeight: 500,
          lineHeight: 1.6,
          maxWidth: '480px',
          marginLeft: 'auto',
          marginRight: 'auto',
          animation: 'fadeInUp 0.7s var(--ease-smooth) 0.45s both'
        }}>
          Fabricación digital profesional. Del concepto al objeto, te acompañamos en cada paso.
        </p>
        <button
          onClick={scrollToContact}
          style={{
            padding: '1rem 2.75rem',
            background: '#b70e17',
            color: '#fff',
            border: '2px solid #b70e17',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '0.95rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            animation: 'fadeInUp 0.7s var(--ease-smooth) 0.6s both',
            boxShadow: '0 4px 20px rgba(183, 14, 23, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = '#b70e17';
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 8px 32px rgba(183, 14, 23, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#b70e17';
            e.target.style.color = '#fff';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 20px rgba(183, 14, 23, 0.3)';
          }}
        >
          Cotiza tu proyecto
        </button>
      </div>
      <div
        onClick={() => document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          opacity: 0.7,
          transition: 'opacity 0.3s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = 1; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = 0.7; }}
      >
        <span style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#888' }}>Descubre</span>
        <div style={{
          width: '24px',
          height: '40px',
          border: '2px solid #b70e17',
          borderRadius: '12px',
          position: 'relative'
        }}>
          <div style={{
            width: '4px',
            height: '8px',
            background: '#b70e17',
            borderRadius: '2px',
            position: 'absolute',
            left: '50%',
            top: '8px',
            transform: 'translateX(-50%)',
            animation: 'scrollBounce 2s ease-in-out infinite'
          }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
