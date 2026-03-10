import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { useInView } from '../hooks/useInView';

const WHATSAPP_NUMBER = '573026233799';

const Contact = ({ preselectedService }) => {
  const [sectionRef, isInView] = useInView({ threshold: 0.12 });
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({
        ...prev,
        mensaje: `Hola, me interesa el servicio de ${preselectedService.title}.\n\n[Describe tu proyecto aquí]`
      }));
    }
  }, [preselectedService]);

  const contactInfo = [
    { icon: <FaEnvelope />, text: 'argotprint@gmail.com', link: 'mailto:argotprint@gmail.com' },
    { icon: <FaWhatsapp />, text: '+57 302 6233799', link: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, me interesa solicitar información sobre impresión 3D.')}` },
    { icon: <FaPhone />, text: '+57 302 4574556', link: 'tel:+573024574556' },
    { icon: <FaInstagram />, text: '@argo.print', link: 'https://instagram.com/argo.print' },
    { icon: <FaMapMarkerAlt />, text: 'Bogotá, Colombia', link: '#' }
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:argotprint@gmail.com?subject=Cotización Argo Print - ${formData.nombre}&body=${encodeURIComponent(formData.mensaje + '\n\n---\nEmail: ' + formData.email)}`;
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) { document.querySelector('[name="nombre"]')?.focus(); return; }
    if (!formData.email.trim()) { document.querySelector('[name="email"]')?.focus(); return; }
    if (!formData.mensaje.trim()) { document.querySelector('[name="mensaje"]')?.focus(); return; }
    const msg = `*Cotización Argo Print*\n\nNombre: ${formData.nombre}\nEmail: ${formData.email}\n\nMensaje:\n${formData.mensaje}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const inputStyle = {
    padding: '1rem 1.2rem',
    background: '#0a0a0a',
    border: '1px solid #222',
    color: '#fff',
    borderRadius: '10px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s'
  };

  return (
    <section id="contacto" ref={sectionRef} style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(180deg, #0d0d0d 0%, #0a0a0a 100%)'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          opacity: 1,
          transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'transform 0.6s ease-out'
        }}>
          <p style={{ color: '#b70e17', fontSize: '0.8rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 600 }}>¿Listo para empezar?</p>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', margin: 0, textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700 }}>
            <span style={{ color: '#b70e17' }}>CONTACTO</span>
          </h2>
          {preselectedService && (
            <span style={{
              display: 'inline-block',
              marginTop: '1rem',
              padding: '0.35rem 1rem',
              background: 'rgba(183, 14, 23, 0.2)',
              color: '#b70e17',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 600,
              animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
            }}>
              Cotización: {preselectedService.title}
            </span>
          )}
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2.5rem',
          alignItems: 'start',
          opacity: 1,
          transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'transform 0.6s ease-out 0.1s'
        }}>
          <div>
            <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '1.25rem', fontWeight: 600 }}>Escríbenos o llámanos</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    color: '#b0b0b0',
                    textDecoration: 'none',
                    fontSize: '1rem',
                    transition: 'color 0.25s'
                  }}
                  target={item.link !== '#' ? '_blank' : undefined}
                  rel={item.link !== '#' ? 'noopener noreferrer' : undefined}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#b70e17'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#b0b0b0'; }}
                >
                  <span style={{ color: '#b70e17', fontSize: '1.1rem' }}>{item.icon}</span>
                  {item.text}
                </a>
              ))}
            </div>
          </div>
          <div style={{
            background: 'linear-gradient(145deg, #111 0%, #0d0d0d 100%)',
            padding: '2.25rem',
            borderRadius: '14px',
            border: '1px solid #1a1a1a'
          }}>
            <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 600 }}>Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre *"
                value={formData.nombre}
                onChange={handleChange}
                style={inputStyle}
                required
                onFocus={(e) => { e.target.style.borderColor = '#b70e17'; e.target.style.boxShadow = '0 0 0 3px rgba(183, 14, 23, 0.15)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#222'; e.target.style.boxShadow = 'none'; }}
              />
              <input
                type="email"
                name="email"
                placeholder="Tu email *"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                required
                onFocus={(e) => { e.target.style.borderColor = '#b70e17'; e.target.style.boxShadow = '0 0 0 3px rgba(183, 14, 23, 0.15)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#222'; e.target.style.boxShadow = 'none'; }}
              />
              <textarea
                name="mensaje"
                placeholder="Cuéntanos sobre tu proyecto... *"
                value={formData.mensaje}
                onChange={handleChange}
                rows="4"
                required
                style={{
                  ...inputStyle,
                  fontFamily: 'inherit',
                  minHeight: '120px',
                  resize: 'vertical'
                }}
                onFocus={(e) => { e.target.style.borderColor = '#b70e17'; e.target.style.boxShadow = '0 0 0 3px rgba(183, 14, 23, 0.15)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#222'; e.target.style.boxShadow = 'none'; }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
                <button
                  type="submit"
                  style={{
                    padding: '0.95rem 1.75rem',
                    background: '#b70e17',
                    color: '#fff',
                    border: '2px solid #b70e17',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#b70e17'; }}
                  onMouseLeave={(e) => { e.target.style.background = '#b70e17'; e.target.style.color = '#fff'; }}
                >
                  Enviar por email
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  style={{
                    padding: '0.95rem 1.75rem',
                    background: '#25D366',
                    color: '#fff',
                    border: '2px solid #25D366',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#25D366'; }}
                  onMouseLeave={(e) => { e.target.style.background = '#25D366'; e.target.style.color = '#fff'; }}
                >
                  <FaWhatsapp size={18} />
                  WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
