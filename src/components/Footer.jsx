import React from 'react';
import { FaInstagram, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const links = [
    { id: 'servicios', label: 'Servicios' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'galeria', label: 'Galería' },
    { id: 'contacto', label: 'Contacto' }
  ];

  const socialStyle = {
    width: '42px',
    height: '42px',
    borderRadius: '10px',
    background: '#111',
    color: '#b70e17',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid #1a1a1a'
  };

  return (
    <footer style={{
      padding: '3rem 2rem 2rem',
      background: '#000',
      borderTop: '1px solid rgba(183, 14, 23, 0.25)'
    }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '2rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid #1a1a1a'
        }}>
          <h2
            onClick={() => scroll('inicio')}
            style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: 0, cursor: 'pointer', letterSpacing: '0.5px' }}
          >
            ARGO<span style={{ color: '#b70e17' }}>PRINT</span>
          </h2>
          <nav style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scroll(l.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#888',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'color 0.25s'
                }}
                onMouseEnter={(e) => { e.target.style.color = '#b70e17'; }}
                onMouseLeave={(e) => { e.target.style.color = '#888'; }}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a
              href="https://instagram.com/argo.print"
              target="_blank"
              rel="noopener noreferrer"
              style={socialStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#b70e17';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = '#b70e17';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#111';
                e.currentTarget.style.color = '#b70e17';
                e.currentTarget.style.borderColor = '#1a1a1a';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <FaInstagram size={18} />
            </a>
            <a
              href={`https://wa.me/573026233799?text=${encodeURIComponent('Hola, me interesa información sobre impresión 3D.')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...socialStyle, color: '#25D366' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#25D366';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = '#25D366';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#111';
                e.currentTarget.style.color = '#25D366';
                e.currentTarget.style.borderColor = '#1a1a1a';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="mailto:argotprint@gmail.com"
              style={socialStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#b70e17';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = '#b70e17';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#111';
                e.currentTarget.style.color = '#b70e17';
                e.currentTarget.style.borderColor = '#1a1a1a';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <FaEnvelope size={16} />
            </a>
          </div>
        </div>
        <div style={{
          paddingTop: '1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <p style={{ color: '#555', fontSize: '0.85rem', margin: 0 }}>
            © {new Date().getFullYear()} Argo Print. Impresión 3D en Bogotá.
          </p>
          <p style={{ color: '#444', fontSize: '0.8rem', margin: 0, fontStyle: 'italic' }}>
            Transformando ideas en realidad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
