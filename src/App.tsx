import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Plus, 
  MessageSquare, 
  ArrowRight, 
  Star, 
  TrendingUp,
  MapPin,
  Calendar,
  Instagram,
  Heart,
  Check,
  Car,
  Shield,
  Navigation
} from 'lucide-react';
import { 
  SERVICOS_MUSICAIS, 
  SERVICOS_AUDIOVISUAL, 
  STREET_CLIPE, 
  DESIGN_IDENTITY, 
  EXPERIENCE_STAGE,
  EXTRAS,
  COMBOS,
  EVENT_PACKAGES,
  EVENT_EXTRAS,
  MOB_WHATSAPP_NUMBER,
  MOB_APP_URL,
  MOB_SERVICES,
  MOB_DIFFERENTIALS,
  WHATSAPP_NUMBER,
  LOVE_LOVE_LESTE_FORM_URL 
} from './constants';
import { FormData, EventFormData } from './types';

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6 md:mb-10">
      <motion.p 
        initial={{ opacity: 0, y: 5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-brand-gray font-bold uppercase tracking-widest text-[9px] md:text-[10px] mb-2"
      >
        {subtitle}
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-display text-3xl md:text-5xl font-black uppercase tracking-compressed text-white leading-none"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function ServiceCard({ service, color = 'purple' }: { service: any, color?: 'purple' | 'blue' | 'white', key?: React.Key }) {
  const isPurple = color === 'purple';
  const isBlue = color === 'blue';
  
  const accentBorder = service.highlighted 
    ? (isPurple ? 'border-brand-purple' : 'border-brand-blue') 
    : 'border-[#222]';
    
  const accentGlow = service.highlighted 
    ? (isPurple ? 'shadow-[0_0_20px_rgba(188,19,254,0.15)]' : 'shadow-[0_0_20px_rgba(0,210,255,0.15)]') 
    : '';

  const handleWhatsApp = () => {
    const message = `Salve, vim pelo No Corre de Artista 🔥\nServiço: ${service.name}\nQuero saber mais!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative p-6 bg-brand-graphite border ${accentBorder} rounded-xl transition-all duration-300 ${accentGlow} flex flex-col h-full overflow-hidden`}
    >
      {service.highlighted && (
        <div className={`absolute -top-2.5 right-5 px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest ${isPurple ? 'bg-brand-purple' : 'bg-brand-blue'} text-white z-10`}>
          {service.id.startsWith('event') ? 'Destaque' : 'Recomendado'}
        </div>
      )}
      
      <div className="mb-4 relative z-10">
        <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gray mb-1">{service.name}</h3>
        {service.subtitle && (
          <p className="text-[10px] text-white/50 font-medium uppercase tracking-wider mb-2 leading-tight">{service.subtitle}</p>
        )}
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black font-display text-white">
            {service.price}
          </span>
          {service.originalPrice && (
            <span className="text-xs text-brand-gray line-through font-medium">
              {service.originalPrice}
            </span>
          )}
        </div>
      </div>

      <ul className="space-y-2.5 mb-6 flex-grow relative z-10">
        {service.features.map((feature: string, idx: number) => (
          <li key={idx} className="flex items-start gap-2 text-[11px] text-brand-gray font-medium leading-tight">
            <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${isPurple ? 'bg-brand-purple' : 'bg-brand-blue'}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {service.indication && (
        <div className="mb-6 p-3 bg-white/5 rounded border border-white/5 relative z-10">
          <p className="text-[9px] font-black uppercase tracking-widest text-brand-blue mb-1">Indicação:</p>
          <p className="text-[10px] text-brand-gray font-medium leading-tight">{service.indication}</p>
        </div>
      )}

      <button 
        onClick={handleWhatsApp}
        className={`w-full py-3.5 rounded-md font-bold uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 group relative z-10 ${
          service.highlighted 
            ? `${isPurple ? 'bg-brand-purple shadow-[0_4px_15px_rgba(188,19,254,0.3)]' : 'bg-brand-blue shadow-[0_4px_15px_rgba(0,210,255,0.3)]'} text-white` 
            : 'border border-[#333] text-white hover:bg-white/5'
        }`}
      >
        {service.ctaText}
      </button>

      {/* Subtle background glow for highlighted event packs */}
      {service.highlighted && service.id.startsWith('event') && (
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-purple/10 blur-2xl rounded-full" />
      )}
    </motion.div>
  );
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    nomeArtistico: '',
    nomeCompleto: '',
    whatsapp: '',
    servicoDesejado: '',
    jaPossuiMusica: 'nao',
    objetivo: '',
    orcamento: '',
  });

  const [eventFormData, setEventFormData] = useState<EventFormData>({
    nome: '',
    whatsapp: '',
    tipoEvento: '',
    dataEvento: '',
    local: '',
    quantidadePessoas: '',
    pacoteInteresse: '',
    orcamento: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Salve, vim pelo No Corre de Artista 🔥\nNome: ${formData.nomeCompleto}\nArtista: ${formData.nomeArtistico}\nServiço: ${formData.servicoDesejado}\nJá tenho música: ${formData.jaPossuiMusica}\nObjetivo: ${formData.objetivo}\nOrçamento: ${formData.orcamento}\nQuero fechar 🙏`;
    
    // Set submitted state before redirect
    setIsSubmitted(true);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    
    // Reset after some time
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const handleEventFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Salve, vim pelo No Corre de Artista 🎉\nNome: ${eventFormData.nome}\n\nEvento: ${eventFormData.tipoEvento}\nData: ${eventFormData.dataEvento}\nLocal: ${eventFormData.local}\nPessoas: ${eventFormData.quantidadePessoas}\n\nPacote: ${eventFormData.pacoteInteresse}\nOrçamento: ${eventFormData.orcamento}\n\nQuero montar minha festa 🙏`;
    
    setIsSubmitted(true);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:flex min-h-screen bg-brand-near-black selection:bg-brand-purple selection:text-white border-[#222]">
      {/* Background Noise Layer */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-[5] bg-noise pointer-events-none" 
      />

      {/* Sidebar - App Navigation style */}
      <aside className="hidden md:flex flex-col w-[300px] sidebar-gradient border-r border-[#222] p-10 fixed h-full justify-between z-20">
        <div>
          <div className="font-display font-black text-3xl leading-[0.85] uppercase text-brand-purple tracking-tighter mb-12 drop-shadow-[0_0_10px_rgba(188,19,254,0.4)]">
            No Corre<br />de Artista
          </div>
          
          <nav className="flex flex-col gap-6">
            <button onClick={() => scrollTo('servicos-musicais')} className="text-left text-white text-[11px] font-black uppercase tracking-[0.2em] border-l-2 border-brand-blue pl-4 hover:text-brand-blue transition-colors">Produção Musical</button>
            <button onClick={() => scrollTo('audiovisual')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Audiovisual</button>
            <button onClick={() => scrollTo('design')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Design & Capas</button>
            <button onClick={() => scrollTo('camping')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Camping de Clipe</button>
            <button onClick={() => scrollTo('eventos')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Festas & Eventos</button>
            <button onClick={() => scrollTo('mob')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Transporte Mob</button>
            <button onClick={() => scrollTo('palco')} className="text-left text-brand-gray text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors pl-4">Vagas & Palco</button>
          </nav>
        </div>

        <div className="glass-blue p-5 rounded-lg">
          <h4 className="text-[11px] font-black uppercase tracking-widest text-brand-blue mb-2">Impacto Social</h4>
          <p className="text-[11px] text-white/70 leading-relaxed font-medium">Parte do valor de cada serviço ajuda projetos sociais na quebrada. Fortaleça a cena.</p>
        </div>
      </aside>

      {/* Mobile Top Navigation */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-[60] bg-brand-near-black/80 backdrop-blur-xl border-b border-white/5 p-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-6 whitespace-nowrap min-w-max">
          <div className="font-display font-black text-brand-purple uppercase text-sm mr-2">No Corre</div>
          <button onClick={() => scrollTo('servicos-musicais')} className="text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-brand-blue active:text-brand-blue">Música</button>
          <button onClick={() => scrollTo('audiovisual')} className="text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-brand-blue active:text-brand-blue">Vídeo</button>
          <button onClick={() => scrollTo('eventos')} className="text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-brand-blue active:text-brand-blue">Eventos</button>
          <button onClick={() => scrollTo('mob')} className="text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-brand-blue active:text-brand-blue">Mob</button>
          <button onClick={() => scrollTo('palco')} className="text-[9px] font-black uppercase tracking-widest text-white/50 hover:text-brand-blue active:text-brand-blue">Palco</button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[300px] p-5 md:p-12 flex flex-col gap-12 md:gap-24 relative z-10 pt-24 md:pt-12">
        {/* Success Feedback Overlay */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 md:left-[calc(50%+150px)] z-[100] bg-brand-graphite border border-brand-purple p-6 rounded-2xl shadow-[0_0_30px_rgba(188,19,254,0.3)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-purple flex items-center justify-center shadow-[0_0_20px_rgba(188,19,254,0.5)]">
                <Check className="w-7 h-7 text-white stroke-[3px]" />
              </div>
              <div>
                <h4 className="font-display font-black uppercase text-white tracking-widest text-sm leading-none mb-1">Corre enviado!</h4>
                <p className="text-brand-gray text-[10px] font-bold uppercase tracking-wider">Redirecionando para o WhatsApp...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp for mobile */}
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="md:hidden fixed bottom-6 right-6 z-50 p-4 bg-brand-purple rounded-full shadow-lg text-white"
        >
          <MessageSquare className="w-6 h-6" />
        </motion.a>

        {/* Hero Section */}
        <header className="flex flex-col gap-6 pt-4 md:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[8px] md:text-[9px] font-bold tracking-[0.2em] uppercase text-brand-blue w-fit"
          >
            <Star className="w-3 h-3 fill-brand-blue" /> +100 artistas impulsionados
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[2.5rem] md:text-[5.5rem] leading-[0.95] md:leading-[0.85] font-black uppercase tracking-tighter max-w-4xl"
          >
            <span className="hero-text-gradient">Transforme sua ideia em</span> <br /> 
            <span className="text-brand-purple drop-shadow-[0_0_15px_rgba(188,19,254,0.4)]">Música Profissional</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-gray text-base md:text-xl font-medium max-w-lg leading-relaxed"
          >
            O corre é seu, a produção é nossa. Do beat ao lançamento, entregamos o kit completo para você estourar.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4">
            <button onClick={() => scrollTo('contato')} className="w-full sm:w-auto px-6 py-4 bg-brand-purple text-white shadow-[0_4px_15px_rgba(188,19,254,0.3)] rounded-md font-bold uppercase tracking-widest text-[10px] md:text-xs">Lançar meu som</button>
            <button onClick={() => scrollTo('servicos-musicais')} className="w-full sm:w-auto px-6 py-4 border border-[#333] text-white rounded-md font-bold uppercase tracking-widest text-[10px] md:text-xs text-center border-white/10">Ver serviços</button>
          </div>
        </header>

        {/* Services Grid (Musical) */}
        <section id="servicos-musicais" className="flex flex-col gap-8">
          <SectionTitle title="Música" subtitle="Produção Independente" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICOS_MUSICAIS.items.map(item => (
              <ServiceCard key={item.id} service={item} />
            ))}
          </div>
        </section>

        {/* Services Grid (Audiovisual) */}
        <section id="audiovisual" className="flex flex-col gap-8">
          <SectionTitle title="Vídeo" subtitle="Identidade Visual & Clipe" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICOS_AUDIOVISUAL.items.map(item => (
              <ServiceCard key={item.id} service={item} color="blue" />
            ))}
          </div>
        </section>

        {/* Camping Bar - Special Highlight */}
        <section id="camping" className="camping-gradient border border-brand-blue rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h4 className="font-display text-2xl md:text-3xl font-black uppercase text-brand-blue tracking-tight mb-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              Camping de Clipe 
              <span className="bg-[#ff3b30] text-white px-3 py-1 rounded text-[10px] font-black tracking-widest uppercase">Vagas Limitadas</span>
            </h4>
            <p className="text-white opacity-80 text-sm md:text-base font-medium max-w-xl">
              Gravação coletiva em locação estratégica. apenas R$399 A VAGA por artista.
            </p>
          </div>
          <button 
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Salve! Quero garantir minha vaga no Camping de Clipe ⚡')}`)}
            className="px-8 py-4 bg-brand-blue text-black font-black uppercase tracking-[0.2em] text-[11px] rounded-md shadow-[0_4px_15px_rgba(0,210,255,0.3)] hover:scale-105 transition-transform shrink-0"
          >
            Garantir Vaga
          </button>
        </section>

        {/* Design Grid */}
        <section id="design" className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-[#222] pt-16">
          <div className="flex flex-col gap-8">
            <SectionTitle title="Identidade" subtitle="Design de Alta Performance" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DESIGN_IDENTITY.items.map(item => (
                <div key={item.id} className="bg-brand-graphite p-6 rounded-xl border border-[#222] hover:border-brand-purple transition-all group flex flex-col justify-between h-full">
                  <div className="mb-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-brand-gray mb-1">{item.name}</h4>
                    <p className="text-2xl font-black font-display text-white">{item.price}</p>
                  </div>
                  <button 
                    onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Salve! Quero fechar: ${item.name}`)}`)}
                    className="w-full py-3 border border-[#333] group-hover:bg-brand-purple group-hover:border-brand-purple text-white group-hover:text-white rounded-md text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                  >
                    Solicitar
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <SectionTitle title="Combos" subtitle="Recomendação do Diretor" />
            {COMBOS.items.map(item => (
              <div key={item.id} className="bg-brand-graphite p-10 rounded-xl border border-brand-purple shadow-[0_0_30px_rgba(188,19,254,0.1)] flex flex-col justify-between h-full relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="text-brand-purple font-black uppercase text-[10px] tracking-widest mb-3">🔥 Ultra Pack</div>
                  <h3 className="text-4xl font-black font-display uppercase tracking-tight text-white mb-2">{item.name}</h3>
                  <p className="text-3xl font-black font-display text-brand-blue mb-8">{item.price}</p>
                  
                  <ul className="space-y-3 mb-12">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs font-bold italic text-white/70">
                        <Plus className="w-4 h-4 text-brand-purple" /> {f}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("SALVE! 🔥 Quero fechar o PACOTE COMPLETO!")}`)}
                    className="w-full py-5 bg-brand-purple text-white shadow-[0_4px_15px_rgba(188,19,254,0.4)] rounded-md font-black uppercase text-xs tracking-widest hover:scale-[1.02] transition-transform"
                  >
                    Garantir Pacote Completo
                  </button>
                </div>
                {/* Visual accent */}
                <div className="absolute top-0 right-0 w-32 h-64 bg-brand-purple/10 blur-[60px] -rotate-45 group-hover:scale-150 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </section>

        {/* Stage & Experience Section */}
        <section id="palco" className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-[#222] pt-16">
          <div className="flex flex-col gap-8">
            <SectionTitle title="Palco" subtitle="Love Love Leste" />
            {EXPERIENCE_STAGE.items.map(item => (
              <div key={item.id} className="bg-brand-graphite p-8 rounded-xl border-2 border-brand-blue relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="text-3xl font-black font-display uppercase tracking-tight text-white mb-2">{item.name}</h3>
                  <p className="text-brand-gray text-sm mb-8 font-medium italic">Mostre sua arte no palco mais quente da Zona Leste. Público real, energia máxima.</p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => window.open(LOVE_LOVE_LESTE_FORM_URL, '_blank')}
                      className="px-6 py-4 bg-brand-blue text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-md shadow-[0_4px_15px_rgba(0,210,255,0.3)] hover:scale-105 transition-transform"
                    >
                      Preencher Formulário
                    </button>
                    <button 
                      onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Salve! Quero saber mais sobre como me apresentar no Love Love Leste 🔥")}`)}
                      className="px-6 py-4 border border-[#333] text-white font-bold uppercase tracking-widest text-[10px] rounded-md hover:bg-white/5 transition-all text-center"
                    >
                      Dúvidas no Zap
                    </button>
                  </div>
                </div>
                {/* Visual accent */}
                <div className="absolute top-0 right-0 w-32 h-64 bg-brand-blue/10 blur-[60px] -rotate-45 group-hover:scale-150 transition-transform duration-1000" />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-8">
            <SectionTitle title="Extras" subtitle="O que mais você precisa?" />
            <div className="grid grid-cols-2 gap-4">
              {EXTRAS.map((extra, idx) => (
                <div key={idx} className="bg-brand-graphite p-5 rounded-lg border border-[#222] flex items-center gap-3">
                  <Plus className="w-4 h-4 text-brand-purple" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-white/80">{extra}</span>
                </div>
              ))}
            </div>
            <div className="p-6 border border-dashed border-[#333] rounded-lg">
              <p className="text-[10px] text-brand-gray font-medium uppercase tracking-widest text-center">Precisa de algo específico? Chama no zap que a gente desenrola.</p>
            </div>
          </div>
        </section>

        {/* Festas & Eventos Section */}
        <section id="eventos" className="flex flex-col gap-12 border-t border-[#222] pt-16">
          <SectionTitle title="FESTAS & EVENTOS" subtitle="Estrutura Completa" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EVENT_PACKAGES.items.map(item => (
              <ServiceCard 
                key={item.id} 
                service={item} 
                color={item.highlighted ? 'purple' : 'white'} 
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-white/5 p-8 md:p-12 rounded-[2rem] border border-white/5">
            <div>
              <h3 className="font-display text-3xl font-black uppercase text-white mb-6">Extras (Eventos)</h3>
              <div className="grid grid-cols-1 gap-4">
                {EVENT_EXTRAS.map((extra, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-brand-graphite rounded-lg border border-[#222]">
                    <span className="text-xs font-bold uppercase tracking-widest text-white">{extra.name}</span>
                    <span className="text-[10px] font-black text-brand-blue">{extra.price}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-8 bg-brand-purple/10 border border-brand-purple/20 rounded-2xl relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="font-display text-2xl font-black uppercase text-white mb-2 italic">Sua festa pode ser simples...</h4>
                  <h4 className="font-display text-4xl font-black uppercase text-brand-purple mb-6 italic leading-none">ou pode ser inesquecível</h4>
                  <button 
                    onClick={() => scrollTo('contato-eventos')}
                    className="px-8 py-4 bg-brand-purple text-white font-black uppercase tracking-widest text-xs rounded-md shadow-lg hover:scale-105 transition-transform"
                  >
                    👉 Quero meu evento agora
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/20 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div id="contato-eventos">
              <h3 className="font-display text-3xl font-black uppercase text-white mb-6">Mande sua Ideia</h3>
              <form onSubmit={handleEventFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Nome</label>
                    <input required type="text" value={eventFormData.nome} onChange={e => setEventFormData({...eventFormData, nome: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">WhatsApp</label>
                    <input required type="tel" value={eventFormData.whatsapp} onChange={e => setEventFormData({...eventFormData, whatsapp: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple"/>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Tipo de Evento</label>
                    <select required value={eventFormData.tipoEvento} onChange={e => setEventFormData({...eventFormData, tipoEvento: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple appearance-none">
                      <option value="">Selecione</option>
                      <option value="Aniversário">Aniversário</option>
                      <option value="Casamento">Casamento</option>
                      <option value="Evento familiar">Evento familiar</option>
                      <option value="Evento corporativo">Evento corporativo</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Data do Evento</label>
                    <input required type="text" value={eventFormData.dataEvento} onChange={e => setEventFormData({...eventFormData, dataEvento: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple" placeholder="Ex: 25/12/2026"/>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Local (Bairro/Região)</label>
                    <input required type="text" value={eventFormData.local} onChange={e => setEventFormData({...eventFormData, local: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple"/>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Qtd de Pessoas</label>
                    <input required type="text" value={eventFormData.quantidadePessoas} onChange={e => setEventFormData({...eventFormData, quantidadePessoas: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple"/>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Pacote</label>
                    <select required value={eventFormData.pacoteInteresse} onChange={e => setEventFormData({...eventFormData, pacoteInteresse: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple appearance-none">
                      <option value="">Selecione</option>
                      {EVENT_PACKAGES.items.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                      <option value="Customizado">Personalizado</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-brand-gray ml-2">Orçamento</label>
                    <input required type="text" value={eventFormData.orcamento} onChange={e => setEventFormData({...eventFormData, orcamento: e.target.value})}
                      className="w-full bg-brand-graphite border border-[#333] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-purple" placeholder="R$"/>
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-brand-purple text-white font-black uppercase text-xs tracking-widest rounded-md shadow-lg hover:scale-[1.02] transition-transform">
                  Solicitar Orçamento ⚡
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* No Corre Mob Section */}
        <section id="mob" className="flex flex-col gap-12 border-t border-[#222] pt-16">
          <SectionTitle title="NO CORRE MOB" subtitle="Mobilidade & Respeito" />
          
          <div className="bg-brand-graphite rounded-[2rem] border border-brand-blue/30 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12 border-b md:border-r border-[#222]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center">
                    <Car className="text-black w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-black uppercase text-white leading-none">Seu corre com segurança</h3>
                    <p className="text-[10px] text-brand-blue font-bold uppercase tracking-widest">Transporte para o dia a dia</p>
                  </div>
                </div>
                
                <h4 className="text-sm font-bold text-white mb-6 leading-relaxed">Transporte personalizado para artistas, mulheres, público LGBTQIAPN+, idosos e famílias que buscam confiança e respeito.</h4>
                
                <div className="space-y-4 mb-10">
                  {MOB_SERVICES.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 text-xs font-bold text-brand-gray">
                      <div className="w-1 h-1 rounded-full bg-brand-blue" />
                      {s}
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-white/5 rounded-xl border border-white/5 inline-block">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-blue mb-1">Valor Médio</p>
                  <p className="text-2xl font-black font-display text-white mb-2">R$4,00 <span className="text-sm font-medium opacity-50">por km</span></p>
                  <p className="text-[10px] text-brand-gray font-medium uppercase tracking-widest">+ taxa base de acordo com o serviço</p>
                </div>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-between bg-noise-heavy relative">
                <div className="space-y-8 relative z-10">
                  <div>
                    <h4 className="font-display text-xl font-black uppercase text-white mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-brand-blue" /> Diferencial
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {MOB_DIFFERENTIALS.map((d, i) => (
                        <div key={i} className="flex items-center gap-2 border border-[#333] p-3 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                          <Check className="w-3 h-3 text-brand-blue" /> {d}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 border border-brand-blue/20 bg-brand-blue/5 rounded-xl">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-blue mb-3">Use o No Corre Mob para:</h5>
                    <ul className="grid grid-cols-2 gap-y-2 text-[10px] font-bold text-white/70 uppercase">
                      <li>• Ir para o estúdio</li>
                      <li>• Chegar nos eventos</li>
                      <li>• Voltar com segurança</li>
                      <li>• Levar sua família</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-12 flex flex-col sm:flex-row gap-4 relative z-10">
                  <button 
                    onClick={() => window.open(`https://wa.me/${MOB_WHATSAPP_NUMBER}?text=${encodeURIComponent("Salve, vim pelo SITE DO No Corre DE ARTISTA🚗\nQuero agendar uma corrida!")}`)}
                    className="flex-1 py-4 bg-brand-blue text-black font-black uppercase tracking-widest text-xs rounded-md shadow-lg flex items-center justify-center gap-3 hover:scale-105 transition-transform"
                  >
                    Agendar Corrida <Navigation className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => window.open(MOB_APP_URL, '_blank')}
                    className="flex-1 py-4 border-2 border-brand-blue text-brand-blue font-black uppercase tracking-widest text-xs rounded-md hover:bg-brand-blue/10 transition-all flex items-center justify-center gap-3"
                  >
                    Acessar Plataforma <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Background graphic */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-brand-blue/5 blur-[100px] pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="p-10 border border-dashed border-[#333] rounded-[2rem] text-center max-w-2xl mx-auto">
            <h4 className="font-display text-4xl font-black uppercase italic text-white mb-4">Seu corre não pode parar</h4>
            <p className="text-brand-gray font-bold uppercase tracking-widest text-xs mb-8">Vai com quem te leva com segurança e confiança.</p>
            <button 
              onClick={() => window.open(`https://wa.me/${MOB_WHATSAPP_NUMBER}`)}
              className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-full shadow-[0_4px_30px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform"
            >
              Agendar Agora ⚡
            </button>
          </div>
        </section>

        {/* Contact Form Area */}
        <section id="contato" className="py-20 border-t border-[#222]">
          <div className="max-w-4xl">
            <div className="mb-12">
              <h2 className="font-display text-5xl font-black uppercase tracking-tighter text-white mb-2">Mande seu Corre</h2>
              <p className="text-brand-gray font-medium">Preencha e entraremos em contato via WhatsApp rapidamente.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">Nome Artístico</label>
                  <input required type="text" value={formData.nomeArtistico} onChange={e => setFormData({...formData, nomeArtistico: e.target.value})}
                    className="w-full bg-brand-graphite border border-[#333] rounded-md px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-all"/>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">WhatsApp</label>
                  <input required type="tel" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                    className="w-full bg-brand-graphite border border-[#333] rounded-md px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-all" placeholder="(11) 98973-8635"/>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">Objetivo Principal</label>
                  <textarea value={formData.objetivo} onChange={e => setFormData({...formData, objetivo: e.target.value})}
                    className="w-full bg-brand-graphite border border-[#333] rounded-md px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-all h-32 resize-none" placeholder="Qual o seu plano?"/>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">Serviço Desejado</label>
                  <select required value={formData.servicoDesejado} onChange={e => setFormData({...formData, servicoDesejado: e.target.value})}
                    className="w-full bg-brand-graphite border border-[#333] rounded-md px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-all appearance-none cursor-pointer">
                    <option value="">Selecione um serviço</option>
                    <option value="Produção">Produção Completa</option>
                    <option value="Clipe">Videoclipe</option>
                    <option value="Camping">Camping de Clipe</option>
                    <option value="Design">Design / Identidade</option>
                    <option value="Combo">Pacote Completo</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">Tenho música pronta?</label>
                  <div className="flex gap-4">
                    {['sim', 'nao'].map(val => (
                      <button key={val} type="button" onClick={() => setFormData({...formData, jaPossuiMusica: val})}
                        className={`flex-1 py-4 rounded-md font-bold uppercase text-[10px] border transition-all ${
                          formData.jaPossuiMusica === val ? 'bg-brand-purple border-brand-purple text-white shadow-lg' : 'bg-transparent border-[#333] text-brand-gray'
                        }`}>
                        {val === 'sim' ? 'SIM' : 'NÃO'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-brand-gray ml-2">Orçamento</label>
                  <input type="text" value={formData.orcamento} onChange={e => setFormData({...formData, orcamento: e.target.value})}
                    className="w-full bg-brand-graphite border border-[#333] rounded-md px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-all" placeholder="R$ 1.000+"/>
                </div>
                <button type="submit" className="w-full py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-md shadow-lg hover:bg-brand-purple hover:text-white transition-all">
                  Enviar Solicitação 🔥
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Footer info/Bottom Bar style */}
        <footer className="mt-auto pt-10 border-t border-[#222] flex flex-col md:flex-row items-center justify-between gap-8 pb-10">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <div className="w-6 h-6 rounded bg-brand-purple flex items-center justify-center">
                <TrendingUp className="text-black w-4 h-4" />
              </div>
              <span className="font-display font-black text-lg tracking-tighter uppercase italic text-white/50">No Corre <span className="text-brand-purple">de Artista</span></span>
            </div>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray">
            Parcelamento no cartão • Desconto à vista • Vagas Limitadas
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple hidden sm:inline">Seu som pode mudar sua vida.</span>
            <button 
              onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`)}
              className="px-6 py-4 bg-brand-purple text-white rounded-md font-bold uppercase tracking-widest text-[10px] shadow-[0_4px_15px_rgba(188,19,254,0.3)] transition-transform hover:scale-105"
            >
              Falar no WhatsApp
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
