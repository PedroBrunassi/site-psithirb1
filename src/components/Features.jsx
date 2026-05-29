import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Eye, ShieldAlert, Sparkles, MessageSquare, Clock, Calendar, Check, ArrowRight } from 'lucide-react';

export default function Features() {
  // 1. DIAGNOSTIC SHUFFLER - Estado e Lógica
  const [shufflerCards, setShufflerCards] = useState([
    { id: 1, title: 'Traumas Repetitivos', desc: 'Identificação de ciclos comportamentais inconscientes herdados.', icon: <ShieldAlert className="text-champagne" size={24} /> },
    { id: 2, title: 'Bloqueios de Linguagem', desc: 'Análise de falhas de comunicação, atos falhos e recalques.', icon: <MessageSquare className="text-champagne" size={24} /> },
    { id: 3, title: 'Padrão do seu eu Profundo', desc: 'Acesso à verdade subjetiva além das máscaras sociais cotidianas.', icon: <Sparkles className="text-champagne" size={24} /> }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShufflerCards(prev => {
        const next = [...prev];
        const last = next.pop();
        next.unshift(last);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 2. LIVRE ASSOCIAÇÃO - Estado e Lógica
  const associationChains = [
    ['Angústia', 'Resistência', 'Transferência', 'Insight'],
    ['Sonho', 'Símbolo', 'Inconsciente', 'Verdade'],
    ['Silêncio', 'Escuta', 'Vínculo', 'Cura'],
    ['Trauma', 'Linguagem', 'Elaboração', 'Liberdade'],
  ];
  const [chainIndex, setChainIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setWordIndex(prev => {
          const next = (prev + 1) % associationChains[chainIndex].length;
          if (next === 0) setChainIndex(c => (c + 1) % associationChains.length);
          return next;
        });
        setFadeIn(true);
      }, 400);
    }, 2200);
    return () => clearInterval(timer);
  }, [chainIndex]);

  // 3. CURSOR PROTOCOL SCHEDULER - Lógica de Animação
  const [schedulerStep, setSchedulerStep] = useState(0); // 0: cursor fora, 1: movendo para Quinta-feira, 2: clicando Quinta-feira, 3: movendo para Salvar, 4: salvando, 5: concluído, 6: reiniciando
  const [selectedDay, setSelectedDay] = useState(null);
  const schedulerCursorRef = useRef(null);
  const thursdayButtonRef = useRef(null);
  const saveButtonRef = useRef(null);

  useEffect(() => {
    let animTimer;
    
    const runAnimation = () => {
      // Passo 0: Inicialização
      setSchedulerStep(0);
      setSelectedDay(null);
      gsap.set(schedulerCursorRef.current, { x: 300, y: 250, opacity: 0, scale: 1 });

      // Passo 1: Entrar cursor e ir para Quinta-feira (index 4)
      animTimer = setTimeout(() => {
        setSchedulerStep(1);
        const rect = thursdayButtonRef.current?.getBoundingClientRect();
        const parentRect = thursdayButtonRef.current?.offsetParent?.getBoundingClientRect();
        if (rect && parentRect) {
          const targetX = rect.left - parentRect.left + rect.width / 2;
          const targetY = rect.top - parentRect.top + rect.height / 2;
          
          gsap.to(schedulerCursorRef.current, {
            x: targetX,
            y: targetY,
            opacity: 1,
            duration: 1.2,
            ease: 'power2.inOut',
            onComplete: () => {
              // Passo 2: Clicar Quinta-feira
              setSchedulerStep(2);
              gsap.to(schedulerCursorRef.current, {
                scale: 0.85,
                duration: 0.15,
                yoyo: true,
                repeat: 1,
                onComplete: () => {
                  setSelectedDay(4); // Quinta-feira
                  // Passo 3: Mover para o botão Salvar
                  animTimer = setTimeout(() => {
                    setSchedulerStep(3);
                    const btnRect = saveButtonRef.current?.getBoundingClientRect();
                    if (btnRect && parentRect) {
                      const btnTargetX = btnRect.left - parentRect.left + btnRect.width / 2;
                      const btnTargetY = btnRect.top - parentRect.top + btnRect.height / 2;
                      
                      gsap.to(schedulerCursorRef.current, {
                        x: btnTargetX,
                        y: btnTargetY,
                        duration: 1.0,
                        ease: 'power2.inOut',
                        onComplete: () => {
                          // Passo 4: Clicar Salvar
                          setSchedulerStep(4);
                          gsap.to(schedulerCursorRef.current, {
                            scale: 0.85,
                            duration: 0.15,
                            yoyo: true,
                            repeat: 1,
                            onComplete: () => {
                              // Passo 5: Agendado com Sucesso
                              setSchedulerStep(5);
                              gsap.to(schedulerCursorRef.current, {
                                opacity: 0,
                                duration: 0.4
                              });
                            }
                          });
                        }
                      });
                    }
                  }, 600);
                }
              });
            }
          });
        }
      }, 1000);
    };

    runAnimation();
    
    // Roda a animação em loop a cada 10 segundos
    const loopInterval = setInterval(runAnimation, 9000);

    return () => {
      clearTimeout(animTimer);
      clearInterval(loopInterval);
    };
  }, []);

  return (
    <section className="relative w-full py-24 md:py-32 bg-obsidian-dark px-6 md:px-16" id="features">
      
      {/* Background Decorativo Dourado Sutil */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-champagne/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-champagne/3 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* CABEÇALHO DA SEÇÃO */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-champagne border border-champagne/30 px-4 py-1.5 rounded-full mb-6 inline-block">
            Mapeamento e Escuta
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight mb-6">
            Mapeamento subjetivo de alto padrão para libertar sua mente.
          </h2>
          <p className="font-sans text-sm md:text-base text-ivory/60 font-light">
            Não tratamos sintomas como dados genéricos. Mapeamos os padrões ocultos em seu inconsciente através de metodologias contemporâneas personalizadas.
          </p>
        </div>

        {/* GRADE DE CARDS INTERATIVOS (MICRO-UIs) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">

          {/* CARD 1: DIAGNOSTIC SHUFFLER */}
          <div className="rounded-3xl border border-white/5 bg-obsidian-card p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-champagne/20 transition-all duration-500">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <Eye size={20} className="text-champagne" />
              </div>
              <h3 className="font-sans font-bold text-xl text-ivory mb-2">Diagnóstico</h3>
              <p className="font-sans text-xs text-ivory/50 font-light mb-8">
                Visualização de loops inconscientes mapeados durante as consultas iniciais.
              </p>

              {/* Shuffler UI Animada */}
              <div className="relative h-[180px] w-full flex items-center justify-center my-6">
                {shufflerCards.map((card, idx) => {
                  // Lógica de profundidade 3D
                  const zIndex = 3 - idx;
                  const scale = 1 - idx * 0.08;
                  const translateY = idx * 16;
                  const opacity = 1 - idx * 0.3;

                  return (
                    <div
                      key={card.id}
                      className="absolute w-full rounded-2xl border border-white/10 bg-obsidian/90 p-4 transition-spring flex items-start gap-3 shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
                      style={{
                        zIndex,
                        transform: `translateY(${translateY}px) scale(${scale})`,
                        opacity,
                        borderLeft: idx === 0 ? '3px solid #C9A84C' : '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      <div className="flex-shrink-0 mt-0.5">{card.icon}</div>
                      <div>
                        <h4 className="font-mono text-xs font-bold text-ivory uppercase tracking-wider">{card.title}</h4>
                        <p className="font-sans text-[10px] text-ivory/60 mt-1 leading-normal">{card.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="border-t border-white/5 pt-4 mt-6">
              <span className="font-mono text-[10px] text-champagne uppercase tracking-widest flex items-center gap-1.5">
                <Check size={10} /> Diagnóstico Inconsciente Mapeado
              </span>
            </div>
          </div>

          {/* CARD 2: TELEMETRY TYPEWRITER */}
          <div className="rounded-3xl border border-white/5 bg-obsidian-card p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-champagne/20 transition-all duration-500">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <MessageSquare size={20} className="text-champagne" />
              </div>
              <h3 className="font-sans font-bold text-xl text-ivory mb-2">Acolhimento de Alta Escuta</h3>
              <p className="font-sans text-xs text-ivory/50 font-light mb-6">
                Feed clínico em tempo real simbolizando o processo de livre associação.
              </p>

              {/* Livre Associação UI */}
              <div className="w-full rounded-2xl bg-obsidian-dark border border-white/10 p-5 h-[190px] flex flex-col justify-between shadow-inner overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-slate-muted">Livre Associação</span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-champagne/60">
                    {chainIndex + 1} / {associationChains.length}
                  </span>
                </div>

                {/* Palavra em destaque */}
                <div className="flex-1 flex flex-col items-center justify-center gap-3">
                  <p
                    className="font-serif italic text-3xl text-champagne text-center leading-none transition-all duration-400"
                    style={{ opacity: fadeIn ? 1 : 0, transform: fadeIn ? 'translateY(0)' : 'translateY(8px)' }}
                  >
                    {associationChains[chainIndex][wordIndex]}
                  </p>

                  {/* Cadeia de pontos indicadores */}
                  <div className="flex items-center gap-2">
                    {associationChains[chainIndex].map((_, i) => (
                      <span
                        key={i}
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: i === wordIndex ? 18 : 5,
                          height: 5,
                          background: i === wordIndex ? '#C9A84C' : 'rgba(201,168,76,0.2)'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Cadeia completa */}
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  {associationChains[chainIndex].map((word, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <span
                        className="font-mono text-[9px] uppercase tracking-wider transition-colors duration-300"
                        style={{ color: i === wordIndex ? '#C9A84C' : 'rgba(255,255,255,0.25)' }}
                      >
                        {word}
                      </span>
                      {i < associationChains[chainIndex].length - 1 && (
                        <span className="text-white/15 text-[9px]">→</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6">
              <span className="font-mono text-[10px] text-champagne uppercase tracking-widest flex items-center gap-1.5">
                <Check size={10} /> Escuta Humanizada Ativa
              </span>
            </div>
          </div>

          {/* CARD 3: CURSOR PROTOCOL SCHEDULER */}
          <div className="rounded-3xl border border-white/5 bg-obsidian-card p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-champagne/20 transition-all duration-500">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-champagne/10 border border-champagne/20 flex items-center justify-center mb-6">
                <Clock size={20} className="text-champagne" />
              </div>
              <h3 className="font-sans font-bold text-xl text-ivory mb-2">Agendamento de Alta Rotina</h3>
              <p className="font-sans text-xs text-ivory/50 font-light mb-6">
                Grade de horários adaptável à rotina executiva com total flexibilidade geográfica.
              </p>

              {/* Scheduler UI interativa com cursor virtual */}
              <div className="w-full rounded-2xl bg-obsidian-dark border border-white/10 p-5 relative overflow-hidden h-[190px] flex flex-col justify-between">
                
                {/* Cursor Virtual SVG */}
                <div 
                  ref={schedulerCursorRef}
                  className="custom-cursor"
                />

                {/* Agenda */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-muted flex items-center gap-1">
                      <Calendar size={10} /> Agenda Semanal
                    </span>
                    <span className="text-[9px] font-mono text-champagne border border-champagne/20 px-2 py-0.5 rounded">
                      Fuso Local GMT-3
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, idx) => (
                      <button
                        key={idx}
                        ref={idx === 4 ? thursdayButtonRef : null} // Quinta-feira será o alvo do cursor
                        className={`py-3 rounded-lg text-xs font-mono font-bold transition-spring border flex flex-col items-center justify-center gap-0.5 ${
                          selectedDay === idx
                            ? 'bg-champagne text-obsidian border-champagne shadow-[0_0_15px_rgba(201,168,76,0.4)]'
                            : 'bg-obsidian/50 text-ivory/60 border-white/5 hover:border-white/20'
                        }`}
                        disabled
                      >
                        <span>{day}</span>
                        {selectedDay === idx && <Check size={8} strokeWidth={4} />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Botão de Confirmação */}
                <button
                  ref={saveButtonRef}
                  className={`w-full py-2.5 rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest transition-spring flex items-center justify-center gap-2 ${
                    schedulerStep >= 4
                      ? 'bg-green-600 text-ivory border border-green-500'
                      : 'bg-champagne/10 text-champagne border border-champagne/30'
                  }`}
                  disabled
                >
                  {schedulerStep >= 4 ? (
                    <>
                      Agendado com Sucesso <Check size={12} />
                    </>
                  ) : (
                    <>
                      Confirmar Horário <ArrowRight size={10} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6">
              <span className="font-mono text-[10px] text-champagne uppercase tracking-widest flex items-center gap-1.5">
                <Check size={10} /> Flexibilidade de Agenda Ativa
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
