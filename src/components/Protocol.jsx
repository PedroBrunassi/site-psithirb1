import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const containerRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current];

    const ctx = gsap.context(() => {
      // Efeito de Empilhamento aplicado SOMENTE no desktop (md+).
      // gsap.matchMedia garante que, ao redimensionar para mobile, os estilos
      // inline (escala/opacidade/blur) sejam revertidos automaticamente — evitando
      // que os cards das Fases 1 e 2 "desapareçam" ao alternar desktop ↔ mobile.
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return; // O último card não precisa encolher

          const nextCard = cards[index + 1];

          gsap.to(card, {
            scale: 0.88,
            opacity: 0.45,
            filter: 'blur(12px)',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 85%',
              end: 'top 15%',
              scrub: true,
              invalidateOnRefresh: true,
            }
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full bg-obsidian-dark py-24 px-6 md:px-16"
      id="protocol"
    >
      <div className="mx-auto max-w-5xl">
        
        {/* CABEÇALHO DA SEÇÃO */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-champagne border border-champagne/30 px-4 py-1.5 rounded-full mb-6 inline-block">
              O Método Thiago Brunassi
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight">
              A jornada de reordenação mental passo a passo.
            </h2>
          </div>
          <p className="font-sans text-sm text-slate-muted max-w-xs font-light leading-relaxed">
            Nossa jornada terapêutica é dividida em três fases integradas para decodificar, mapear e restaurar a sua estabilidade psíquica.
          </p>
        </div>

        {/* GRADE DE EMPILHAMENTO DE CARDS (STACKING CARDS) */}
        <div className="flex flex-col gap-24 relative">
          
          {/* CARD 1 — ESCUTA E LIVRE ASSOCIAÇÃO */}
          <div 
            ref={card1Ref}
            className="sticky top-28 w-full rounded-4xl border border-white/5 bg-obsidian-card p-8 md:p-14 min-h-[450px] md:min-h-[500px] flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] origin-bottom transition-all"
          >
            {/* Esquerda: Conteúdo */}
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-sm tracking-widest text-champagne block mb-4 uppercase">
                  Fase 01 // Acolhimento
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-ivory mb-6 tracking-tight">
                  Escuta Ativa e Livre Associação
                </h3>
                <p className="font-sans text-sm md:text-base text-ivory/60 font-light leading-relaxed mb-6">
                  No silêncio da sessão, estabelecemos um ambiente seguro e de total confidencialidade. Damos voz aos seus pensamentos livres, mapeando lapsos, atos falhos e metáforas oníricas para capturar as primeiras pistas do inconsciente.
                </p>
              </div>
              <div className="font-mono text-[10px] text-slate-muted uppercase tracking-wider border-t border-white/5 pt-4">
                [Status] Coleta de Impressões Psíquicas
              </div>
            </div>

            {/* Direita: Animação SVG (Círculos concêntricos rodando lentamente) */}
            <div className="w-full md:w-80 h-64 md:h-80 flex items-center justify-center relative overflow-hidden rounded-3xl bg-obsidian/40 border border-white/5">
              <svg className="w-48 h-48 animate-[spin_40s_linear_infinite]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="5 5" className="opacity-30" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="#C9A84C" strokeWidth="1" strokeDasharray="30 10" className="opacity-60" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="#C9A84C" strokeWidth="0.75" className="opacity-40" />
                <circle cx="50" cy="50" r="15" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="5 15" className="opacity-80" />
                <path d="M50 5 L50 95 M5 50 L95 50" stroke="#C9A84C" strokeWidth="0.25" className="opacity-20" />
              </svg>
              {/* Ponto central fixo brilhante */}
              <div className="absolute w-2 h-2 rounded-full bg-champagne shadow-[0_0_10px_#C9A84C]" />
            </div>
          </div>

          {/* CARD 2 — MAPEAMENTO DO INCONSCIENTE */}
          <div 
            ref={card2Ref}
            className="sticky top-28 w-full rounded-4xl border border-white/5 bg-obsidian-card p-8 md:p-14 min-h-[450px] md:min-h-[500px] flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] origin-bottom transition-all"
          >
            {/* Esquerda: Conteúdo */}
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-sm tracking-widest text-champagne block mb-4 uppercase">
                  Fase 02 // Diagnóstico
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-ivory mb-6 tracking-tight">
                  Mapeamento dos Padrões Reprimidos
                </h3>
                <p className="font-sans text-sm md:text-base text-ivory/60 font-light leading-relaxed mb-6">
                  Investigamos profundamente os mecanismos de defesa estruturais. O analista atua como um decodificador, identificando traumas cíclicos, barreiras de autossabotagem e conflitos não resolvidos que originam a ansiedade.
                </p>
              </div>
              <div className="font-mono text-[10px] text-slate-muted uppercase tracking-wider border-t border-white/5 pt-4">
                [Status] Rastreamento de Bloqueios Emocionais
              </div>
            </div>

            {/* Direita: Animação SVG (Scanner laser horizontal se movendo em grade) */}
            <div className="w-full md:w-80 h-64 md:h-80 flex items-center justify-center relative overflow-hidden rounded-3xl bg-obsidian/40 border border-white/5">
              {/* Grade de pontos */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 p-6 gap-4 opacity-15">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-champagne" />
                ))}
              </div>
              
              {/* Laser Line animada via CSS */}
              <div className="absolute w-[80%] h-px bg-gradient-to-r from-transparent via-champagne to-transparent shadow-[0_0_8px_#C9A84C] animate-[scan_3s_ease-in-out_infinite]" />
            </div>

            <style>{`
              @keyframes scan {
                0%, 100% { top: 10%; opacity: 0.3; }
                50% { top: 90%; opacity: 1; }
              }
            `}</style>
          </div>

          {/* CARD 3 — REORDENAÇÃO E ALÍVIO */}
          <div 
            ref={card3Ref}
            className="sticky top-28 w-full rounded-4xl border border-white/5 bg-obsidian-card p-8 md:p-14 min-h-[450px] md:min-h-[500px] flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] origin-bottom transition-all"
          >
            {/* Esquerda: Conteúdo */}
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-sm tracking-widest text-champagne block mb-4 uppercase">
                  Fase 03 // Integração
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-ivory mb-6 tracking-tight">
                  Reordenação Emocional e Autoconhecimento
                </h3>
                <p className="font-sans text-sm md:text-base text-ivory/60 font-light leading-relaxed mb-6">
                  Integramos as verdades descobertas ao seu cotidiano. Alcançamos a reestruturação cognitiva e a superação dos sintomas debilitantes, construindo um posicionamento subjetivo forte, estável e consciente.
                </p>
              </div>
              <div className="font-mono text-[10px] text-slate-muted uppercase tracking-wider border-t border-white/5 pt-4">
                [Status] Estabilização Psíquica Concluída
              </div>
            </div>

            {/* Direita: Animação SVG (Onda pulsante estilo EKG) */}
            <div className="w-full md:w-80 h-64 md:h-80 flex items-center justify-center relative overflow-hidden rounded-3xl bg-obsidian/40 border border-white/5">
              <svg className="w-64 h-32" viewBox="0 0 200 100">
                <path 
                  d="M 10,50 L 50,50 L 60,30 L 70,70 L 80,45 L 85,55 L 90,50 L 130,50 L 140,20 L 150,80 L 160,40 L 165,55 L 170,50 L 195,50" 
                  fill="none" 
                  stroke="#C9A84C" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="400"
                  strokeDashoffset="400"
                  className="animate-[drawEKG_4s_linear_infinite]"
                />
              </svg>
            </div>

            <style>{`
              @keyframes drawEKG {
                0% { stroke-dashoffset: 400; }
                50% { stroke-dashoffset: 0; }
                100% { stroke-dashoffset: -400; }
              }
            `}</style>
          </div>

        </div>

      </div>
    </section>
  );
}
