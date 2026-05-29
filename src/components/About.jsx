import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Revelação da foto com sutil zoom e rotação de perspectiva 3D
      gsap.fromTo(imageContainerRef.current,
        { opacity: 0, scale: 0.95, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Entrada em cascata do bloco de texto
      gsap.fromTo(textContainerRef.current.children,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textContainerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-obsidian-dark px-6 md:px-16 overflow-hidden border-t border-white/5"
      id="about"
    >
      <div className="mx-auto max-w-5xl relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* ESQUERDA: FOTO DO PSICANALISTA (profile.jpg com estilização editorial) */}
        <div 
          ref={imageContainerRef}
          className="w-full md:w-[45%] flex flex-col items-center relative"
        >
          {/* Moldura de Luxo Ouro */}
          <div className="absolute inset-0 border border-champagne/30 rounded-3xl transform translate-x-3 translate-y-3 pointer-events-none" />
          
          <div className="relative w-full aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 bg-obsidian-card shadow-2xl group">
            {/* Overlay dourado sutil no hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
            
            {/* Foto de Perfil com filtro P&B e transição */}
            <img 
              src="/profile.jpg" 
              alt="Dr. Thiago - Psicanalista Clínico"
              onError={(e) => {
                // Caso o usuário ainda não tenha salvo a imagem como profile.jpg na pasta public
                // Nós definimos um fallback elegante para que o site continue lindo e funcional!
                e.target.onerror = null; 
                e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop';
              }}
              className="w-full h-full object-cover transition-all duration-[8s] filter grayscale contrast-[1.15] brightness-90 group-hover:scale-105"
            />
            
            {/* Tarjeta de Localização e Nome na Imagem */}
            <div className="absolute bottom-6 left-6 z-20">
              <span className="font-mono text-[9px] uppercase tracking-widest text-champagne block mb-1">
                Psicanalista Titular
              </span>
              <span className="font-serif italic text-lg text-ivory">
                Dr. Thiago
              </span>
            </div>
          </div>

        </div>

        {/* DIREITA: CONTEÚDO BIOGRÁFICO PERSUASIVO */}
        <div 
          ref={textContainerRef}
          className="flex-1 flex flex-col gap-6 md:gap-8"
        >
          <div>
            <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-champagne border border-champagne/30 px-4 py-1.5 rounded-full mb-4 inline-block">
              O Analista
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight mb-4">
              Escuta clínica comprometida com a sua verdade.
            </h2>
            <p className="font-sans text-sm text-champagne/80 font-light tracking-wide mb-1">
              Profissional especialista em Psicanálise e Doutor em Filosofia (Univ Federal de SP)
            </p>
            <p className="font-serif italic text-lg text-champagne">
              "A cura psicanalítica não é sobre moldar-se ao mundo, mas sobre desvendar a verdade única de quem você é."
            </p>
          </div>

          <div className="flex flex-col gap-4 font-sans text-sm text-ivory/70 font-light leading-relaxed">
            <p>
              Sou psicoterapeuta e psicanalista de orientação clínica contemporânea, com anos de dedicação no estudo das estruturas do inconsciente, da ansiedade executiva e da superação de traumas emocionais profundos.
            </p>
            <p>
              Entendo que o sofrimento psíquico não é um erro a ser corrigido rapidamente com paliativos, mas uma mensagem do inconsciente que pede escuta e compreensão. Minha atuação clínica é estruturada para oferecer um espaço de total confidencialidade, acolhimento livre de julgamentos e precisão de diagnóstico psíquico.
            </p>
          </div>

          {/* Destaques de Autoridade */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 mt-2">
            
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-champagne flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-sans font-bold text-xs text-ivory uppercase tracking-wider">Sigilo Absoluto</h4>
                <p className="font-sans text-[10px] text-slate-muted leading-normal mt-1">Conformidade ética estrita.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Award className="text-champagne flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-sans font-bold text-xs text-ivory uppercase tracking-wider">Mapeamento do seu eu</h4>
                <p className="font-sans text-[10px] text-slate-muted leading-normal mt-1">Livre associação e sonhos.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
