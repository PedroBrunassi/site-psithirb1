import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTAClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de avaliação na Clínica Thiago Brunassi.");
    window.open(`https://wa.me/5543991941589?text=${message}`, '_blank');
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-6 pointer-events-none">
      <nav 
        className={`mx-auto max-w-5xl w-full rounded-full transition-spring pointer-events-auto ${
          scrolled 
            ? 'glassmorphism py-3 px-6 md:px-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)] translate-y-2' 
            : 'bg-transparent py-4 px-4'
        } flex items-center justify-between border border-transparent`}
        style={scrolled ? {} : { borderBottom: '1px solid rgba(255, 255, 255, 0.03)' }}
      >
        {/* LOGO */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-serif italic text-xl md:text-2xl text-gradient-gold tracking-wide transition-spring group-hover:scale-105">
            Thiago Brunassi
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-muted uppercase border border-slate-muted/20 px-2 py-0.5 rounded-full hidden sm:inline-block">
            Clínica
          </span>
        </a>

        {/* LINKS DESKTOP */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#features" className="text-ivory/80 hover:text-champagne transition-magnetic hover:translate-y-[-1px]">Mapeamento</a>
          <a href="#philosophy" className="text-ivory/80 hover:text-champagne transition-magnetic hover:translate-y-[-1px]">Manifesto</a>
          <a href="#protocol" className="text-ivory/80 hover:text-champagne transition-magnetic hover:translate-y-[-1px]">Método</a>
        </div>

        {/* CTA & MENU BOTÃO */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCTAClick}
            className="relative hidden sm:inline-flex items-center gap-2 overflow-hidden px-6 py-2.5 rounded-full font-medium tracking-wider text-xs uppercase bg-champagne text-obsidian transition-magnetic hover:scale-[1.04] active:scale-[0.98] group"
          >
            <span className="relative z-10 flex items-center gap-1.5 font-bold">
              Agendar Consulta <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="absolute inset-0 bg-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </button>

          {/* Botão Hambúrguer Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full border border-white/10 hover:border-champagne/40 transition-magnetic text-ivory active:scale-95"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* MENU MOBILE EXPANSÍVEL */}
      <div 
        className={`md:hidden fixed inset-x-4 top-24 rounded-3xl glassmorphism p-6 transition-all duration-500 transform origin-top ${
          mobileMenuOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-5 text-base font-medium tracking-wider">
          <a 
            href="#features" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-ivory/80 hover:text-champagne py-2 border-b border-white/5 transition-all"
          >
            Mapeamento Clínico
          </a>
          <a 
            href="#philosophy" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-ivory/80 hover:text-champagne py-2 border-b border-white/5 transition-all"
          >
            Manifesto Psicanalítico
          </a>
          <a 
            href="#protocol" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-ivory/80 hover:text-champagne py-2 border-b border-white/5 transition-all"
          >
            Método de Tratamento
          </a>
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              handleCTAClick();
            }}
            className="w-full mt-2 py-3 rounded-full bg-champagne text-obsidian text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
          >
            Agendar Consulta <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </header>
  );
}
