import { ArrowUp } from 'lucide-react';

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-obsidian-dark text-ivory pt-20 pb-10 px-6 md:px-16 rounded-t-[4rem] border-t border-white/5 overflow-hidden" style={{zIndex: 30, position: 'relative', isolation: 'isolate'}}>
      
      {/* Luz dourada de fundo sutil */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-champagne/2 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* PARTE SUPERIOR DO FOOTER: GRADE DE LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-8 border-b border-white/5">

          {/* Coluna 1: Logo & Slogan */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2 group w-max">
              <span className="font-serif italic text-2xl text-gradient-gold tracking-wide transition-spring group-hover:scale-102">
                Thiago Brunassi
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-muted uppercase border border-slate-muted/20 px-2 py-0.5 rounded-full">
                Clínica
              </span>
            </a>
            <p className="font-sans text-xs text-ivory/50 font-light leading-relaxed max-w-sm">
              Um espaço dedicado à decodificação do inconsciente, alívio do sofrimento psíquico e reordenação subjetiva. Psicoterapia e psicanálise clínica contemporânea.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-champagne">
              Navegação
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-light text-ivory/70">
              <a href="#hero" className="hover:text-champagne transition-magnetic w-max">Início</a>
              <a href="#features" className="hover:text-champagne transition-magnetic w-max">Mapeamento Clínico</a>
              <a href="#philosophy" className="hover:text-champagne transition-magnetic w-max">Manifesto</a>
              <a href="#protocol" className="hover:text-champagne transition-magnetic w-max">Método Thiago Brunassi</a>
            </div>
          </div>

        </div>

        {/* CONTATO: WHATSAPP E INSTAGRAM — fora do grid para evitar sobreposição mobile */}
        <div className="py-8 border-b border-white/5 relative z-20">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-champagne mb-4">
            Contato
          </h4>
          <div className="flex flex-col gap-4 items-start">
            <a
              href="https://wa.me/5543991941589?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20consulta%20de%20avalia%C3%A7%C3%A3o%20com%20Thiago%20Brunassi."
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 w-max text-ivory/70 hover:text-champagne hover:translate-x-1 transition-all duration-300 ease-out flex items-center gap-2 text-xs font-light py-2"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" style={{flexShrink:0}}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/brunassithiago/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 w-max text-ivory/70 hover:text-champagne hover:translate-x-1 transition-all duration-300 ease-out flex items-center gap-2 text-xs font-light py-2"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" style={{flexShrink:0}}>
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              Instagram
            </a>
          </div>
        </div>

        {/* PARTE INFERIOR DO FOOTER: STATUS DO SISTEMA & CREDITS */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Direitos Reservados */}
          <p className="font-mono text-[9px] text-slate-muted uppercase tracking-widest">
            © {new Date().getFullYear()} Todos os direitos reservados a Thiago Rodrigo Brunassi
          </p>

          {/* Voltar ao topo e Créditos */}
          <div className="flex items-center gap-6">
            <button 
              onClick={scrollToTop}
              className="p-2.5 rounded-full border border-white/5 bg-obsidian-card hover:border-champagne/30 text-slate-muted hover:text-champagne transition-spring active:scale-95"
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
            <div className="font-mono text-[9px] text-slate-muted uppercase tracking-widest text-right flex flex-col gap-1">
              <span>© {new Date().getFullYear()} Clínica Thiago Brunassi.</span>
              <span className="text-[8px] text-slate-muted/40">Desvelando o inconsciente.</span>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
