import React from 'react';
import { FaCube, FaPaintBrush, FaRocket, FaCog, FaSearch, FaHeadset } from 'react-icons/fa';
import { useInView } from '../hooks/useInView';

const Services = ({ onRequestQuote }) => {
  const [sectionRef, isInView] = useInView({ threshold: 0.08 });

  const services = [
    { id: 'impresion-3d', icon: <FaCube />, title: 'Impresión 3D', description: 'Fabricación de piezas personalizadas con alta precisión. Múltiples materiales: PLA, PETG, ABS, TPU y más.', cta: 'Cotizar' },
    { id: 'diseno-3d', icon: <FaPaintBrush />, title: 'Diseño 3D', description: 'Modelado profesional para tus proyectos. Transformamos tus bocetos o ideas en archivos listos para imprimir.', cta: 'Solicitar' },
    { id: 'prototipado', icon: <FaRocket />, title: 'Prototipado rápido', description: 'Desarrollo ágil de prototipos funcionales. Validamos tu producto antes de invertir en producción masiva.', cta: 'Comenzar' },
    { id: 'post-procesamiento', icon: <FaCog />, title: 'Post-procesamiento', description: 'Acabado profesional: lijado, pintura, impermeabilización. Piezas listas para uso final.', cta: 'Consultar' },
    { id: 'escaneo-3d', icon: <FaSearch />, title: 'Escaneo 3D', description: 'Digitalización de objetos existentes. Replica, modifica o documenta piezas con precisión.', cta: 'Cotizar' },
    { id: 'asesoria', icon: <FaHeadset />, title: 'Asesoría técnica', description: 'Orientación experta en materiales y diseño optimizado. Acompañamiento de principio a fin.', cta: 'Agendar' }
  ];

  const handleCotizar = (service) => {
    onRequestQuote?.(service);
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="servicios" ref={sectionRef} style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(180deg, #0d0d0d 0%, #111 50%, #0d0d0d 100%)',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '3.5rem',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.65s ease-out, transform 0.65s ease-out'
        }}>
          <p style={{ color: '#b70e17', fontSize: '0.8rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 600 }}>Lo que hacemos</p>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', margin: 0, textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700 }}>
            NUESTROS <span style={{ color: '#b70e17' }}>SERVICIOS</span>
          </h2>
          <p style={{ color: '#999', maxWidth: '520px', margin: '1rem auto 0', fontSize: '1rem', lineHeight: 1.65 }}>
            Soluciones integrales en fabricación digital. Desde la idea hasta la pieza terminada.
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.75rem'
        }}>
          {services.map((service, i) => (
            <div
              key={service.id}
              style={{
                background: 'linear-gradient(145deg, #0f0f0f 0%, #0a0a0a 100%)',
                padding: '2rem',
                borderRadius: '14px',
                border: '1px solid #1a1a1a',
                position: 'relative',
                overflow: 'hidden',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.5s ease-out ${0.15 + i * 0.06}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.15 + i * 0.06}s, all 0.3s`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(183, 14, 23, 0.5)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 48px rgba(183, 14, 23, 0.15)';
                const bar = e.currentTarget.querySelector('.bar');
                const icon = e.currentTarget.querySelector('.icon');
                if (bar) bar.style.height = '100%';
                if (icon) icon.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1a1a1a';
                e.currentTarget.style.transform = isInView ? 'translateY(0)' : 'translateY(40px)';
                e.currentTarget.style.boxShadow = 'none';
                const bar = e.currentTarget.querySelector('.bar');
                const icon = e.currentTarget.querySelector('.icon');
                if (bar) bar.style.height = '0';
                if (icon) icon.style.transform = 'scale(1)';
              }}
            >
              <div className="bar" style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '3px',
                height: 0,
                background: 'linear-gradient(180deg, #b70e17, #8a0b11)',
                transition: 'height 0.3s ease'
              }} />
              <div className="icon" style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                background: 'rgba(183, 14, 23, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                fontSize: '1.4rem',
                color: '#b70e17',
                transition: 'transform 0.3s ease'
              }}>
                {service.icon}
              </div>
              <h3 style={{ color: '#fff', margin: '0 0 0.6rem', fontSize: '1.15rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                {service.title}
              </h3>
              <p style={{ color: '#999', margin: '0 0 1.25rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {service.description}
              </p>
              <button
                onClick={() => handleCotizar(service)}
                style={{
                  padding: '0.55rem 1.2rem',
                  background: 'transparent',
                  color: '#b70e17',
                  border: '2px solid #b70e17',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#b70e17';
                  e.target.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#b70e17';
                }}
              >
                {service.cta} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
