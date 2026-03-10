import React, { useState } from 'react';
import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  const [selectedService, setSelectedService] = useState(null);

  const handleRequestQuote = (service) => {
    setSelectedService(service);
  };

  const styles = {
    app: {
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      backgroundColor: '#000000',
      color: '#ffffff',
      lineHeight: 1.6
    }
  };

  return (
    <div style={styles.app}>
      <Navbar />
      <Hero />
      <About />
      <Services onRequestQuote={handleRequestQuote} />
      <Gallery />
      <Contact preselectedService={selectedService} />
      <Footer />
    </div>
  );
};

export default App;
