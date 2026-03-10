import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScroll = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'galeria', label: 'Galería' },
    { id: 'contacto', label: 'Contacto' }
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 0',
        background: scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(183, 14, 23, 0.4)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.2)' : 'none',
        transition: 'all 0.35s ease',
        animation: 'slideDown 0.5s ease-out'
      }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1
            onClick={() => handleScroll('inicio')}
            style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fff', letterSpacing: '0.5px', margin: 0, cursor: 'pointer' }}
          >
            ARGO<span style={{ color: '#b70e17' }}>PRINT</span>
          </h1>

          <div style={{ display: isMobile ? 'none' : 'flex', gap: '2.5rem' }}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScroll(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  padding: '0.25rem 0',
                  transition: 'color 0.25s'
                }}
                onMouseEnter={(e) => { e.target.style.color = '#b70e17'; }}
                onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.9)'; }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            style={{
              display: isMobile ? 'flex' : 'none',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '1.4rem',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 998,
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? 'visible' : 'hidden',
          transition: 'opacity 0.3s, visibility 0.3s'
        }}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div style={{
        position: 'fixed',
        top: 0,
        right: isOpen ? 0 : '-100%',
        width: 'min(300px, 85vw)',
        height: '100vh',
        background: 'linear-gradient(180deg, #0a0a0a 0%, #000 100%)',
        zIndex: 999,
        padding: '5rem 1.5rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
        transition: 'right 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        borderLeft: '1px solid rgba(183, 14, 23, 0.3)'
      }}>
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => handleScroll(link.id)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontWeight: 600,
              fontSize: '1rem',
              padding: '1rem',
              textAlign: 'left',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'color 0.25s, padding-left 0.25s',
              borderBottom: '1px solid rgba(255,255,255,0.05)'
            }}
            onMouseEnter={(e) => { e.target.style.color = '#b70e17'; e.target.style.paddingLeft = '1.25rem'; }}
            onMouseLeave={(e) => { e.target.style.color = '#fff'; e.target.style.paddingLeft = '1rem'; }}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;
