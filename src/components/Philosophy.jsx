import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar ScrollTrigger no GSAP
gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const bgImageRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Efeito Parallax suave na imagem de fundo
      gsap.fromTo(bgImageRef.current, 
        { yPercent: -15 },
        { 
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // 2. Animação de Revelação de Texto palavra por palavra (Efeito SplitText customizado)
      const animateText = (element) => {
        const words = element.querySelectorAll('.word-span');
        gsap.fromTo(words,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      };

      if (text1Ref.current) animateText(text1Ref.current);
      if (text2Ref.current) animateText(text2Ref.current);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Helper para dividir frase em palavras
  const splitTextIntoSpans = (text) => {
    return text.split(' ').map((word, idx) => (
      <span key={idx} className="inline-block overflow-hidden mr-3 pb-1">
        <span className="word-span inline-block transform opacity-0">
          {word}
        </span>
      </span>
    ));
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-32 md:py-48 bg-obsidian overflow-hidden flex items-center justify-center px-6 md:px-16"
      id="philosophy"
    >
      {/* Imagem de Textura Clássica de Mármore Escuro / Sombras com Parallax e Opacidade Ultra Baixa */}
      <div 
        ref={bgImageRef}
        className="absolute inset-0 w-full h-[130%] bg-cover bg-center opacity-[0.035] filter grayscale brightness-50 pointer-events-none"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop')` 
        }}
      />

      {/* Gradientes profundos de isolamento */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent pointer-events-none" />

      {/* CONTEÚDO DO MANIFESTO */}
      <div className="mx-auto max-w-5xl w-full relative z-10 flex flex-col gap-12 md:gap-16">
        
        {/* Marcador */}
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-champagne/40" />
          <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-champagne">
            O Manifesto Clínico
          </span>
        </div>

        {/* FRASES CONTRASTANTES PERSUASIVAS */}
        <div className="flex flex-col gap-10 md:gap-14 max-w-4xl">
          
          {/* DECLARAÇÃO 1: ABORDAGEM COMUM (MINIMALISTA / APAGADA) */}
          <div 
            ref={text1Ref}
            className="font-sans font-light text-xl sm:text-2xl md:text-3xl lg:text-4xl text-ivory/40 leading-relaxed"
          >
            {splitTextIntoSpans("A maioria das terapias foca em: silenciar sintomas superficiais e anestesiar a dor imediata.")}
          </div>

          {/* DECLARAÇÃO 2: ABORDAGEM DIFERENCIADA (GIGANTE / DRAMÁTICA) */}
          <div 
            ref={text2Ref}
            className="font-serif italic text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-champagne leading-tight"
          >
            {splitTextIntoSpans("Nós focamos em: desvelar a verdade oculta do seu inconsciente para libertar o seu eu profundo.")}
          </div>

        </div>

      </div>
    </section>
  );
}
