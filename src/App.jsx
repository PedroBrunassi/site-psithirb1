import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import About from './components/About';
import Protocol from './components/Protocol';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Overlay de Ruído Analógico com feTurbulence (Obrigatório por GEMINI.md) */}
      <div className="noise-overlay" />

      {/* Estrutura de Componentes da Landing Page Cinematográfica */}
      <Navbar />
      <main className="relative z-10 w-full overflow-x-hidden">
        <Hero />
        <Features />
        <Philosophy />
        <About />
        <Protocol />
      </main>
      <Footer />
    </>
  );
}

export default App;
