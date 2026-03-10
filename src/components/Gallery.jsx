import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [sectionRef, isInView] = useInView({ threshold: 0.08 });

  const images = [
    { id: 1, src: '/images/gallery/proyecto1.jpg', title: 'Proyecto 1' },
    { id: 2, src: '/images/gallery/proyecto2.jpg', title: 'Proyecto 2' },
    { id: 3, src: '/images/gallery/galeria1.jpg', title: 'Galería 1' },
    { id: 4, src: '/images/gallery/galeria2.jpg', title: 'Galería 2' },
    { id: 5, src: '/images/gallery/galeria3.jpg', title: 'Galería 3' },
    { id: 6, src: '/images/gallery/galeria4.jpg', title: 'Galería 4' },
    { id: 7, src: '/images/gallery/galeria5.jpg', title: 'Galería 5' },
    { id: 8, src: '/images/gallery/diseno3d.jpg', title: 'Diseño 3D' },
    // Nuevas imágenes
    { id: 9, src: '/images/gallery/medallas.jpeg', title: 'Medallas' },
    { id: 10, src: '/images/gallery/perrito2.jpeg', title: 'Perrito 2' },
    { id: 11, src: '/images/gallery/camara.jpeg', title: 'Cámara' },
    { id: 12, src: '/images/gallery/templo.jpeg', title: 'Templo' },
    { id: 13, src: '/images/gallery/perrito.jpeg', title: 'Perrito' },
  ];

  return (
    <section id="galeria" ref={sectionRef} style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0f0f 100%)'
    }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.65s ease-out, transform 0.65s ease-out'
        }}>
          <p style={{ color: '#b70e17', fontSize: '0.8rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 600 }}>Nuestro trabajo</p>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.9rem, 4vw, 2.4rem)', margin: 0, textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700 }}>
            GALERÍA DE <span style={{ color: '#b70e17' }}>PROYECTOS</span>
          </h2>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.25rem'
        }}>
          {images.map((img, i) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '14px',
                aspectRatio: '1',
                cursor: 'pointer',
                border: '1px solid #1a1a1a',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(35px)',
                transition: `opacity 0.5s ease-out ${0.1 + i * 0.05}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.1 + i * 0.05}s, border-color 0.3s`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(183, 14, 23, 0.5)';
                const im = e.currentTarget.querySelector('img');
                const ov = e.currentTarget.querySelector('.ov');
                if (im) im.style.transform = 'scale(1.08)';
                if (ov) ov.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1a1a1a';
                const im = e.currentTarget.querySelector('img');
                const ov = e.currentTarget.querySelector('.ov');
                if (im) im.style.transform = 'scale(1)';
                if (ov) ov.style.opacity = '0';
              }}
            >
              <img
                src={img.src}
                alt={img.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              />
              <div className="ov" style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 35%, rgba(183, 14, 23, 0.92) 100%)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                padding: '1.5rem',
                opacity: 0,
                transition: 'opacity 0.35s'
              }}>
                <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>Ver proyecto</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            cursor: 'pointer',
            animation: 'fadeIn 0.25s ease-out'
          }}
          onClick={(e) => e.target === e.currentTarget && setSelectedImage(null)}
        >
          <div style={{ position: 'relative', maxWidth: '92%', maxHeight: '92%' }} onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                borderRadius: '10px',
                boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
                animation: 'modalZoom 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
              }}
            />
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Cerrar"
              style={{
                position: 'absolute',
                top: '-44px',
                right: 0,
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: '#b70e17',
                border: 'none',
                color: '#fff',
                fontSize: '1.4rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.25s'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'scale(1.1)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;