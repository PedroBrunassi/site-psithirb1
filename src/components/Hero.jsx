import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, MapPin } from 'lucide-react';
import SplitText from './SplitText';

export default function Hero() {
  const containerRef = useRef(null);
  const descRef = useRef(null);
  const geoRef = useRef(null);
  const ctaRef = useRef(null);
  const location = 'Londrina, PR';


  // Animação Cinematográfica com GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      // Animação suave de entrada dos elementos com staggered delay
      tl.fromTo(descRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0 }, 0.7)
        .fromTo(geoRef.current, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8 }, 0.9)
        .fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.1)
        .fromTo('.scroll-indicator', { opacity: 0, y: -20 }, { opacity: 1, y: 0, repeat: -1, yoyo: true, duration: 1.5 }, 1.5);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCTAClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta de avaliação na Clínica Thiago Brunassi.');
    window.open(`https://wa.me/5543991941589?text=${message}`, '_blank');
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 pt-36 pb-20 overflow-hidden bg-obsidian"
      id="hero"
    >
      {/* Background Cinematográfico - Novo divã de psicanálise premium sem pessoas */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-[20s] transform scale-105 hover:scale-100 filter grayscale brightness-[0.25] contrast-[1.15]"
        style={{ 
          backgroundImage: `url('/hero_couch.png')` 
        }}
      />
      
      {/* Gradiente dramático de Obsidiana para Preto no topo/fundo */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/30 to-transparent pointer-events-none" />
      
      {/* Grid Decorativo em Linhas Ouro Sutil */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-full h-full border-l border-r border-champagne mx-auto max-w-5xl" />
      </div>

      {/* CONTEÚDO PRINCIPAL - Terço inferior esquerdo */}
      <div className="relative z-10 max-w-4xl text-left mt-4 md:mt-8">
        
        {/* Marcador GEO Dinâmico (SEO & Conversão) */}
        <div 
          ref={geoRef}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-champagne/20 bg-champagne/5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-champagne"></span>
          </span>
          <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase text-champagne flex items-center gap-1.5">
            <MapPin size={12} className="inline" /> Atendimento Online e Presencial: {location}
          </span>
        </div>

        {/* TÍTULO DRAMÁTICO MONUMENTAL */}
        <h1 className="flex flex-col gap-1 md:gap-2 mb-6">
          <SplitText
            text="O mistério do inconsciente encontra a"
            tag="span"
            className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory tracking-tight"
            splitType="words"
            delay={80}
            duration={0.9}
            ease="power3.out"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            rootMargin="0px"
            textAlign="left"
          />
          <SplitText
            text="Clareza."
            tag="span"
            className="font-serif italic text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-champagne leading-none tracking-normal"
            splitType="chars"
            delay={60}
            duration={1.1}
            ease="power3.out"
            from={{ opacity: 0, y: 60, rotateX: -30 }}
            to={{ opacity: 1, y: 0, rotateX: 0 }}
            threshold={0.2}
            rootMargin="0px"
            textAlign="left"
          />
        </h1>

        {/* DESCRIÇÃO E PROPÓSITO PERSUASIVO */}
        <p 
          ref={descRef}
          className="font-sans text-sm sm:text-base md:text-lg text-ivory/60 max-w-2xl mb-8 leading-relaxed font-light"
        >
          Seja bem-vindo à Clínica Thiago Brunassi. Desenvolvemos uma abordagem psicanalítica profunda, estruturada para decifrar traumas invisíveis, reordenar a ansiedade crônica e guiar o seu desenvolvimento pessoal com escuta humanizada absoluta.
        </p>

        {/* AÇÃO PRINCIPAL E SINALIZAÇÃO DE SUPORTE */}
        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <button 
            onClick={handleCTAClick}
            className="px-10 py-4.5 rounded-full font-sans font-bold tracking-wider text-xs sm:text-sm uppercase bg-champagne text-obsidian transition-spring hover:scale-[1.04] hover:shadow-[0_10px_35px_rgba(201,168,76,0.3)] active:scale-[0.98]"
          >
            Agendar Sessão de Avaliação
          </button>
          
          <span className="font-mono text-[10px] tracking-widest text-slate-muted uppercase border-l border-white/10 pl-6 py-2">
            Disponibilidade Online para todo o Brasil & Exterior
          </span>
        </div>
      </div>

      {/* INDICADOR DE ROLAGEM */}
      <div className="absolute right-6 md:right-16 bottom-8 z-10 flex flex-col items-center gap-3 pointer-events-none scroll-indicator">
        <span className="font-mono text-[10px] tracking-widest uppercase text-slate-muted writing-mode-vertical transform rotate-90 mb-6">
          Scroll
        </span>
        <ArrowDown size={14} className="text-champagne animate-bounce" />
      </div>
    </section>
  );
}
