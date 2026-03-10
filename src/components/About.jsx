import React from 'react';
import { useInView } from '../hooks/useInView';

const About = () => {
  const [sectionRef, isInView] = useInView({ threshold: 0.12 });

  const paragraphs = [
    <>Somos <strong style={{ color: '#fff', fontWeight: 600 }}>Juan José y Carlos</strong>, dos diseñadores apasionados por la innovación, la tecnología y la creación de soluciones a través de la fabricación digital.</>,
    <>En Argo Print transformamos ideas en objetos reales mediante impresión 3D personalizada en Bogotá. Nacimos con el propósito de acercar la fabricación digital a emprendedores, empresas y creadores que buscan piezas únicas y funcionales.</>,
    <>Creemos en el poder del diseño para resolver problemas, optimizar procesos y materializar proyectos que antes parecían imposibles. Más que imprimir objetos, construimos experiencias, impulsamos ideas y acompañamos a nuestros clientes a hacer realidad lo que imaginan.</>
  ];

  return (
    <section id="nosotros" ref={sectionRef} style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0d0d 100%)',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '2.75rem',
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.65s ease-out, transform 0.65s ease-out'
        }}>
          <p style={{
            color: '#b70e17',
            fontSize: '0.8rem',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
            fontWeight: 600
          }}>
            Conoce al equipo
          </p>
          <h2 style={{
            color: '#fff',
            fontSize: 'clamp(1.9rem, 4vw, 2.4rem)',
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontWeight: 700
          }}>
            SOBRE <span style={{ color: '#b70e17' }}>NOSOTROS</span>
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, transparent, #b70e17, transparent)',
            margin: '1.75rem auto 0',
            borderRadius: '2px',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'center',
            transition: 'opacity 0.5s ease-out 0.2s, transform 0.5s ease-out 0.2s'
          }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          {paragraphs.map((content, i) => (
            <p
              key={i}
              style={{
                margin: '0 0 1.5rem',
                fontSize: '1.05rem',
                lineHeight: 1.9,
                color: '#b5b5b5',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.55s ease-out ${0.3 + i * 0.1}s, transform 0.55s ease-out ${0.3 + i * 0.1}s`
              }}
            >
              {content}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
