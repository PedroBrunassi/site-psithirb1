import React from 'react';
import { Check, ArrowRight, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';

export default function Pricing() {
  const journeys = [
    {
      name: 'Sessão Singular',
      tagline: 'Para diagnósticos ou crises imediatas.',
      price: 'Consulte',
      isPopular: false,
      whatsappMessage: 'Olá! Gostaria de agendar uma Sessão Singular de avaliação psicanalítica na Clínica Thiago Brunassi.',
      benefits: [
        'Sessão individual de 50 minutos',
        'Abordagem de crise ou emergência imediata',
        'Mapeamento inicial de ansiedade/trauma',
        'Atendimento Online ou Presencial',
        'Suporte de confidencialidade padrão'
      ]
    },
    {
      name: 'Jornada Thiago Brunassi',
      tagline: 'O padrão de ouro da psicanálise contemporânea.',
      price: 'Recomendado',
      isPopular: true,
      whatsappMessage: 'Olá! Tenho interesse na Jornada Thiago Brunassi de acompanhamento contínuo e gostaria de saber as condições de agendamento.',
      benefits: [
        'Sessões semanais fixas de 50 minutos',
        'Mapeamento de padrões inconscientes avançado',
        'Análise de livre associação contínua',
        'Acesso prioritário a horários flexíveis',
        'Ambiente clínico exclusivo e confidencialidade máxima',
        'Relatório de evolução subjetiva a cada 6 meses'
      ]
    },
    {
      name: 'Jornada Integral',
      tagline: 'Para executivos e alto desenvolvimento pessoal.',
      price: 'Exclusivo',
      isPopular: false,
      whatsappMessage: 'Olá! Gostaria de mais informações sobre a Jornada Integral de Psicanálise de Alta Performance.',
      benefits: [
        'Duas sessões semanais fixas de 50 minutos',
        'Mapeamento profundo de traumas e barreiras',
        'Análise do inconsciente e aconselhamento contínuo',
        'Suporte WhatsApp direto para gestão emocional',
        'Fidelidade geográfica total (ajuste de fuso)',
        'Relatório de evolução subjetiva a cada 3 meses'
      ]
    }
  ];

  const handleCTAClick = (message) => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5543991941589?text=${encoded}`, '_blank');
  };

  return (
    <section className="relative w-full py-24 md:py-32 bg-obsidian px-6 md:px-16" id="pricing">
      
      {/* Luz dourada de fundo sutil */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-champagne/3 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* CABEÇALHO */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-champagne border border-champagne/30 px-4 py-1.5 rounded-full mb-6 inline-block">
            Sessões e Acompanhamento
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-ivory tracking-tight mb-6">
            Jornadas estruturadas sob total discrição.
          </h2>
          <p className="font-sans text-sm md:text-base text-ivory/60 font-light">
            Investir em psicanálise é o maior protocolo de desenvolvimento que você pode realizar. Escolha a jornada ideal para o seu momento de vida.
          </p>
        </div>

        {/* GRADE DE JORNADAS (PRICING CARDS) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {journeys.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 md:p-10 flex flex-col justify-between transition-spring border shadow-2xl relative ${
                item.isPopular
                  ? 'bg-obsidian border-champagne scale-105 shadow-[0_20px_50px_rgba(201,168,76,0.15)] z-20'
                  : 'bg-obsidian-card border-white/5 hover:border-white/20 z-10'
              }`}
            >
              {/* Selo Popular */}
              {item.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-champagne text-obsidian font-mono text-[9px] font-bold tracking-widest uppercase px-4 py-1 rounded-full shadow-[0_5px_15px_rgba(201,168,76,0.3)] flex items-center gap-1">
                  <Sparkles size={10} /> Recomendado
                </div>
              )}

              <div>
                {/* Nome do Plano */}
                <div className="mb-6">
                  <h3 className="font-sans font-bold text-2xl text-ivory mb-2">{item.name}</h3>
                  <p className="font-sans text-xs text-ivory/55 leading-relaxed font-light">{item.tagline}</p>
                </div>

                {/* Preço / Categoria */}
                <div className="mb-8 border-b border-white/5 pb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-muted block mb-1">
                    Modalidade
                  </span>
                  <span className="font-serif italic text-3xl md:text-4xl text-gradient-gold font-bold">
                    {item.price}
                  </span>
                </div>

                {/* Lista de Benefícios */}
                <ul className="flex flex-col gap-4 mb-8">
                  {item.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-xs text-ivory/70 font-light leading-snug">
                      <Check size={14} className="text-champagne mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botão de Agendamento */}
              <button
                onClick={() => handleCTAClick(item.whatsappMessage)}
                className={`w-full py-4.5 rounded-xl font-sans font-bold tracking-wider text-xs uppercase transition-magnetic flex items-center justify-center gap-2 group ${
                  item.isPopular
                    ? 'bg-champagne text-obsidian hover:scale-[1.03] active:scale-[0.98]'
                    : 'bg-white/5 text-ivory border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-[0.98]'
                }`}
              >
                Solicitar Jornada <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          ))}
        </div>

        {/* NOTA DE CONFIDENCIALIDADE E SEGURANÇA */}
        <div className="mt-16 text-center max-w-xl mx-auto flex flex-col items-center gap-4 border border-white/5 bg-obsidian-card p-6 rounded-2xl">
          <ShieldCheck className="text-champagne" size={24} />
          <h4 className="font-sans font-bold text-sm text-ivory uppercase tracking-wider">
            Protocolo de Alta Discreção e Sigilo
          </h4>
          <p className="font-sans text-[11px] text-ivory/50 leading-relaxed font-light">
            Seguimos rigorosamente o Código de Ética Psicanalítica e a LGPD. Todos os dados clínicos, cadastrais e agendamentos são tratados sob sigilo médico-terapêutico absoluto, mantendo sua privacidade integral.
          </p>
        </div>

      </div>
    </section>
  );
}
