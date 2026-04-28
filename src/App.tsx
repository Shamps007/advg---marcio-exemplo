import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Gavel, ShieldCheck, Wallet, ArrowRight, Menu, X, Landmark, Building, Building2, Shield, Phone, ChevronUp, CheckCircle2 } from 'lucide-react';
import { Button } from './components/ui/button';

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá%20Dr.%20Marcio,%20vim%20pelo%20site%20e%20gostaria%20de%20uma%20análise%20sobre%20meu%20contrato.";

const fadeInParams = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

// WhatsApp Icon SVG
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    width="24" height="24" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="currentColor" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" fill="none" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal">
      {/* Navbar */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-charcoal' : 'text-white'}`}
          >
            Marcio Santos<span className="text-gold">.</span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Início', 'Expertise', 'Diferenciais', 'Resultados'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  isScrolled ? 'text-charcoal' : 'text-white/90'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block"
          >
            <Button 
              variant={isScrolled ? "default" : "gold"} 
              className={`rounded-full relative group ${!isScrolled && 'animate-pulse'}`}
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Falar com Advogado
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </Button>
          </motion.div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-charcoal' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu (Glassmorphism) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {['Início', 'Expertise', 'Diferenciais', 'Resultados'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
            <Button variant="gold" size="lg" className="mt-8 rounded-full" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-5 h-5 mr-3" />
                Avaliar Meu Caso
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="início" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-charcoal text-white overflow-hidden">
        {/* Subtle background abstract shape */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal-light/30 rounded-l-full blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6">
              Defesa Estratégica <br className="hidden md:block" />
              contra Abusos Bancários <br className="hidden md:block" />
              e <span className="text-gold italic">Injustiças Contratuais</span>.
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-lg leading-relaxed">
              Recupere seu patrimônio e restabeleça a justiça. Advocacia de alto rigor técnico para causas complexas contra grandes instituições.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gold" size="lg" className="rounded-full text-base px-8 h-14 shadow-xl shadow-gold/20 hover:shadow-gold/40 hover:-translate-y-1 transition-all duration-300 group" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Avaliar Meu Caso Agora
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="bg-charcoal border border-white/10 rounded-sm relative overflow-hidden flex flex-col">
               <img src="/advg.jpg" alt="Dr. Marcio Santos" className="w-full h-auto block" />
               <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent"></div>
               
               <div className="absolute bottom-0 left-0 w-full z-10 p-8">
                 <p className="font-serif text-2xl font-bold text-white">Dr. Marcio Santos</p>
                 <p className="text-gold text-sm tracking-widest uppercase">OAB/SP 123.456</p>
               </div>
            </div>
            {/* Accent frame */}
            <div className="absolute -inset-4 border border-gold/30 rounded-sm -z-10 translate-x-4 translate-y-4"></div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-ivory border-b border-charcoal/5 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-charcoal/50 uppercase tracking-widest mb-6">
            Expertise comprovada em ações contra:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using icons as metaphor for banks */}
             <div className="flex items-center gap-2"><Landmark className="w-6 h-6"/> <span className="font-serif font-bold text-xl">Itaú</span></div>
             <div className="flex items-center gap-2"><Building className="w-6 h-6"/> <span className="font-serif font-bold text-xl">Bradesco</span></div>
             <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6"/> <span className="font-serif font-bold text-xl">Santander</span></div>
             <div className="flex items-center gap-2"><Building2 className="w-6 h-6"/> <span className="font-serif font-bold text-xl">Caixa</span></div>
             <div className="flex items-center gap-2 font-sans font-bold text-xl text-purple-900"><span className="text-purple-600">nu</span>bank</div>
          </div>
        </div>
      </section>

      {/* Practice Areas (Bento Grid) */}
      <section id="expertise" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center max-w-2xl mx-auto mb-16" {...fadeInParams}>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Áreas de Atuação</h2>
            <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-charcoal/70 text-lg">
              Soluções jurídicas cirúrgicas para reequilibrar o jogo contra o sistema financeiro e garantir seus direitos fundamentais.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Revisão de Juros Abusivos",
                desc: "Análise profunda de contratos de financiamento, empréstimos e cartão de crédito para expurgar taxas ilegais.",
                icon: Scale,
                colSpan: "lg:col-span-2"
              },
              {
                title: "Indenização por Danos Morais",
                desc: "Reparação financeira por cobranças vexatórias, negativação indevida ou falha na prestação de serviços.",
                icon: Gavel,
                colSpan: "lg:col-span-1"
              },
              {
                title: "Recuperação (Golpe do PIX)",
                desc: "Responsabilização bancária por falha de segurança em fraudes e golpes virtuais.",
                icon: ShieldCheck,
                colSpan: "lg:col-span-1"
              },
              {
                title: "Superendividamento",
                desc: "Adoção da Lei do Superendividamento para repactuação de dívidas, preservando o mínimo existencial da sua família.",
                icon: Wallet,
                colSpan: "lg:col-span-2"
              }
            ].map((area, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-ivory border border-charcoal/5 p-8 flex flex-col group hover:-translate-y-2 hover:border-gold transition-all duration-300 ${area.colSpan}`}
              >
                <div className="w-14 h-14 bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-white transition-colors">
                  <area.icon className="w-6 h-6 " />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{area.title}</h3>
                <p className="text-charcoal/70 leading-relaxed mt-auto">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section id="diferenciais" className="py-24 bg-ivory">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div {...fadeInParams}>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Por que escolher nossa banca?</h2>
                <div className="w-16 h-1 bg-gold mb-8"></div>
                <p className="text-charcoal/80 text-lg mb-8 leading-relaxed">
                  Não tratamos processos como números. Nossa abordagem é focada na excelência técnica e na transparência absoluta com o cliente.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="mt-1"><CheckCircle2 className="text-gold w-6 h-6" /></div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">Advocacia Artesanal</h4>
                      <p className="text-charcoal/70">Estudo pormenorizado e estratégico de cada caso. Sem petições genéricas, apenas teses jurídicas sólidas e individualizadas.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1"><CheckCircle2 className="text-gold w-6 h-6" /></div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">Acesso à Justiça</h4>
                      <p className="text-charcoal/70">Avaliação inicial sem compromisso. Estruturamos nossos honorários vinculados ao êxito e benefício econômico gerado para você.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                {...fadeInParams}
                className="bg-charcoal text-white p-10 md:p-14 relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full"></div>
                <h3 className="font-serif text-2xl font-bold mb-6 relative z-10">Agende uma Análise de Contrato</h3>
                <p className="text-white/70 mb-8 relative z-10">
                   Você pode estar pagando muito mais do que realmente deve. Envie seu caso para nossa equipe especializada.
                </p>
                <Button variant="gold" size="lg" className="w-full relative z-10 rounded-full h-14 text-base shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" asChild>
                   <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                     Quero Analisar Meu Caso
                     <WhatsAppIcon className="w-5 h-5" />
                   </a>
                </Button>
              </motion.div>
            </div>
         </div>
      </section>

      {/* Stats */}
      <section id="resultados" className="py-24 bg-charcoal text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <motion.div className="pt-8 md:pt-0" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <div className="font-serif text-5xl md:text-6xl font-bold text-gold mb-2">98%</div>
              <div className="text-white/70 uppercase tracking-widest text-sm font-medium">Clientes Satisfeitos</div>
            </motion.div>
            <motion.div className="pt-8 md:pt-0" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="font-serif text-5xl md:text-6xl font-bold text-gold mb-2">+1000</div>
              <div className="text-white/70 uppercase tracking-widest text-sm font-medium">Contratos Revisados</div>
            </motion.div>
            <motion.div className="pt-8 md:pt-0" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="font-serif text-5xl md:text-6xl font-bold text-gold mb-2">BR</div>
              <div className="text-white/70 uppercase tracking-widest text-sm font-medium">Atendimento Nacional</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/50 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="font-serif text-2xl font-bold tracking-tight text-white mb-6">
              Marcio Santos<span className="text-gold">.</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed">
              Advocacia estratégica e resolutiva com atuação em todo o território nacional. Defesa rigorosa dos seus interesses.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Contato Direto</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" /> (11) 99999-9999
                </a>
              </li>
              <li>
                <a href="mailto:contato@marciosantos.adv.br" className="hover:text-gold transition-colors flex items-center gap-2">
                  <span>✉</span> contato@marciosantos.adv.br
                </a>
              </li>
            </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Horário de Atendimento</h4>
             <ul className="space-y-2 text-sm">
               <li>Segunda a Sexta - 09h às 18h</li>
               <li>Atendimento Online (Nacional)</li>
               <li>Reuniões Presenciais (Sob agendamento)</li>
             </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs">
          <p>© {new Date().getFullYear()} Marcio Santos Advocacia Estratégica. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
             <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
             <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* Floating Action Button (WhatsApp) & Scroll to Top */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <AnimatePresence>
          {isScrolled && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-charcoal hover:bg-ivory transition-colors border border-charcoal/5"
              aria-label="Voltar ao topo"
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <motion.a
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-[#25D366] rounded-full shadow-xl shadow-[#25D366]/20 flex items-center justify-center text-white hover:bg-[#22bf5b] transition-colors relative"
          aria-label="Falar no WhatsApp"
        >
          {/* Subtle pulse ring behind */}
          <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-50"></div>
          <WhatsAppIcon className="w-8 h-8" />
        </motion.a>
      </div>
    </div>
  );
}
