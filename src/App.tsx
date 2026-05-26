import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Cpu, 
  Music, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  Moon, 
  Sun, 
  ChevronRight, 
  ArrowUpRight, 
  Code2, 
  Printer, 
  Layers, 
  Sliders, 
  Clock, 
  ExternalLink,
  ChevronDown,
  Info,
  MessageSquare
} from 'lucide-react';

import { ServiceDetail, ServiceId } from './types';
import NetworkBackground from './components/NetworkBackground';
import FantabonApp from './components/FantabonApp';
import ContactForm from './components/ContactForm';
import ServiceDetailsModal from './components/ServiceDetailsModal';

// Static details for Services
const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'CAD_3D',
    title: 'Progettazione & Prototipazione 3D',
    description: 'Progettazione CAD meccanica d\'avanguardia e stampa 3D additiva ad altissima precisione.',
    longDescription: 'Ziodan Workshop offre servizi integrati per la creazione di parti meccaniche, ricambi funzionali, prototipi industriali e modelli artistici. Trasformiamo le tue idee in oggetti fisici con geometrie complesse, ottimizzando i modelli per le migliori tecnologie di stampa.\n\nDalla scansione e reverse engineering di componenti usurati, fino alla modellazione parametrica e alla fabbricazione con materiali tecnici resistenti alle alte temperature e sollecitazioni chimiche.',
    icon: '3d',
    tags: ['Stampa 3D', 'Modellazione CAD', 'Tecnologie Additive'],
    features: [
      'Stampa 3D FDM / FFF ad elevata stabilità termica',
      'Stampa MSLA / LCD in resina liquida ultra-dettagliata',
      'Modellazione 3D parametrica CAD (parti ad incastro complesso)',
      'Reverse engineering da oggetti reali',
      'Post-elaborazione chimica e levigatura dei modelli'
    ],
    specs: [
      { label: 'Volume Massimo', value: '300 x 300 x 300 mm' },
      { label: 'Materiali FDM', value: 'PLA, PETG, ABS, TPU, ASA, PA-CF' },
      { label: 'Precisione Resine', value: 'Fino a 22 micrometri (8K)' },
      { label: 'Tolleranza Dimensionale', value: '±0.1 mm' }
    ]
  },
  {
    id: 'SOFTWARE',
    title: 'Sviluppo Software & Web App',
    description: 'Progettazione di applicazioni web moderne, interattive ed efficienti su misura per te.',
    longDescription: 'Realizziamo soluzioni digitali complete: interfacce web responsive, gestionali aziendali, dashboard per il controllo di macchinari e l\'analisi dei dati, ed integrazioni AI.\n\nOttimizziamo e automatizziamo inoltre flussi di lavoro manuali complessi, integrando calcoli e fogli Microsoft Excel / Google Sheets con sistemi programmabili avanzati per farti risparmiare ore di attività ripetitive e azzerare i margini d\'errore.',
    icon: 'code',
    tags: ['Web App React', 'Automazione Excel', 'Integrazione Cloud'],
    features: [
      'Sviluppo front-end con React, Vite e Tailwind CSS',
      'Backend scalabili con Node.js, Express e PostgreSQL/Firebase',
      'Automazione e scripting di flussi dati con Python',
      'Integrazione di modelli AI & Large Language Models (Gemini)',
      'Interfacce per la visualizzazione di telemetrie e grafici 3D'
    ],
    specs: [
      { label: 'Linguaggi', value: 'TypeScript, JavaScript, Python' },
      { label: 'Framework', value: 'React 19, Express, Tailwind v4' },
      { label: 'Database supportati', value: 'Firestore, PostgreSQL, SQLite' },
      { label: 'Hosting Consigliato', value: 'Cloud Run, Vercel, Firebase' }
    ]
  },
  {
    id: 'DJ_AUDIO',
    title: 'Intrattenimento & DJ Services',
    description: 'Service audio, luci professionale e selezione musicale di alto livello per ogni tipo di evento.',
    longDescription: 'Uniamo la passione per la musica alla competenza tecnologica per creare l\'atmosfera acustica e visiva perfetta per il tuo evento privato, festa aziendale o cerimonia.\n\nForniamo console professionali, altoparlanti ad alta fedeltà con taratura d\'ambiente controllata via software, e un impianto luci dinamico sincronizzato a tempo di musica per un\'esperienza immersiva e memorabile.',
    icon: 'audio',
    tags: ['Mixing Live', 'Console Pioneer', 'Audio & Luci Pro'],
    features: [
      'DJ Set con generi personalizzati e transizioni armoniche',
      'Diffusori acustici professionali tarati per ambienti interni/esterni',
      'Illuminazione architetturale LED ed effetti con macchine del fumo',
      'Microfonatura wireless ad ampio raggio per interventi e presentazioni',
      'Progettazione della scaletta musicale in sinergia con il cliente'
    ],
    specs: [
      { label: 'Console Primaria', value: 'Pioneer DJ XDJ/DDJ' },
      { label: 'Potenza Impianto', value: 'Fino a 3000 Watt RMS' },
      { label: 'Illuminazione', value: 'Fari LED RGBWA, Teste Mobili' },
      { label: 'Latenza wireless', value: '< 2.5 ms (Frequenze UHF)' }
    ]
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [quoteServiceType, setQuoteServiceType] = useState<ServiceId | 'GENERAL'>('GENERAL');

  // Load and apply dark mode preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSelectQuoteService = (id: ServiceId) => {
    setQuoteServiceType(id);
    const formElement = document.getElementById('contatti-form-anchor');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: "Qual è il raggio d'azione geografico per i servizi di DJ e stampa 3D?",
      a: "I servizi software e di progettazione CAD 3D vengono erogati interamente online in tutto il mondo. Per la spedizione di prototipi stampati in 3D effettuiamo spedizioni tracciate in tutta Italia. Per i DJ Services e allestimento audio/luci, operiamo principalmente nell'area locale/regionale (disponibili a trasferte concordate)."
    },
    {
      q: "Come vengono calcolati i prezzi per una stampa 3D?",
      a: "I prezzi sono formulati sulla base della quantità di materiale utilizzato (in grammi), il tempo stimato di stampa, la precisione richiesta e il tipo di polimero (PLA, resina ultra-fine o materiali ultra-resistenti PA-CF). Forniamo sempre un preventivo dettagliato e trasparente dopo aver esaminato il file .STL o .STEP."
    },
    {
      q: "Cos'è esattamente l'app 'FantaBon'?",
      a: "FantaBon è una piattaforma web reale creata nel nostro laboratorio per automatizzare il caricamento dei dati delle performance, i calcoli e gli scambi della nostra lega privata di Fantacalcio, eliminando i vecchi fogli Excel manuali. Oggi il progetto è cresciuto ed è una piattaforma di produzione completa e attiva, accessibile da qualsiasi browser all'indirizzo fantabon.ziodanworkshop.org."
    },
    {
      q: "Posso commissionare un'app personalizzata o un'automazione Excel?",
      a: "Assolutamente sì. Lo sviluppo di software su misura e la trasformazione di logiche Excel complesse in web directory o script Python autonomi sono tra le nostre maggiori specializzazioni. Descrivici il tuo problema nel modulo in fondo e ti proporremo una soluzione tecnologica."
    }
  ];

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-850'} transition-colors duration-300 relative overflow-x-hidden`}>
      
      {/* GLOW DECORATIONS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/15 dark:bg-violet-900/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-[40%] h-[50%] rounded-full bg-indigo-600/10 dark:bg-indigo-950/10 blur-[150px] pointer-events-none"></div>

      {/* FLOAT HEADER */}
      <header className="sticky top-4 inset-x-0 z-40 max-w-5xl mx-auto px-4">
        <nav className="bg-white/80 dark:bg-slate-950/75 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/80 rounded-2xl py-3 px-5 flex items-center justify-between shadow-lg shadow-slate-100/40 dark:shadow-none transition-all">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-display font-black text-lg shadow-md shadow-violet-500/25 tracking-tighter transition-transform group-hover:scale-105">
              ZW
            </div>
            <div className="hidden sm:block">
              <span className="block font-display font-black text-xs text-slate-950 dark:text-white uppercase tracking-wider leading-none">Ziodan</span>
              <span className="block font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Workshop</span>
            </div>
          </a>

          {/* Menus */}
          <div className="flex items-center gap-1.5 md:gap-5">
            <div className="hidden md:flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <a href="#servizi" className="hover:text-violet-600 dark:hover:text-violet-400 py-1 transition-colors">Servizi</a>
              <a href="#fantabon" className="hover:text-violet-600 dark:hover:text-violet-400 py-1 transition-colors flex items-center gap-1">
                Fantabon <span className="bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 text-[8px] px-1.5 py-0.5 rounded font-bold">New</span>
              </a>
              <a href="#faq" className="hover:text-violet-600 dark:hover:text-violet-400 py-1 transition-colors">Faq</a>
              <a href="#contatti" className="hover:text-violet-600 dark:hover:text-violet-400 py-1 transition-colors">Contatti</a>
            </div>

            <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800 hidden md:block"></div>

            {/* Dark mode switcher */}
            <button 
              onClick={toggleDarkMode}
              aria-label="Inverti tema colore"
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 dark:text-slate-300 transition-all active:scale-95"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-600" />}
            </button>

            {/* CTA action */}
            <a 
              href="#contatti" 
              className="bg-slate-950 hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-500 text-white font-sans text-xs font-bold py-2.5 px-4 rounded-xl shadow-lg shadow-violet-500/10 dark:shadow-none transition-all active:scale-[0.98] shrink-0"
            >
              Contattaci
            </a>
          </div>

        </nav>
      </header>

      {/* HERO HERO SECTION */}
      <section className="relative pt-16 pb-20 md:py-28 max-w-6xl mx-auto px-4 z-10 flex flex-col items-center">
        
        {/* Network Constellation background rendered directly under the hero text */}
        <div className="absolute inset-x-0 top-0 h-[105%] overflow-hidden z-0">
          <NetworkBackground darkMode={darkMode} />
        </div>

        {/* Hero Copy */}
        <div className="relative text-center max-w-3xl space-y-6 z-10">
          
          <div className="inline-flex items-center gap-1.5 bg-violet-100/80 dark:bg-violet-950/45 border border-violet-200/35 dark:border-violet-800/40 px-3 py-1.5 rounded-full text-xs font-semibold text-violet-600 dark:text-violet-400 tracking-wide shadow-xs animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dove la tecnologia incontra la creatività</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-slate-950 dark:text-white tracking-tight leading-[1.05] drop-shadow-xs">
            Il laboratorio creativo per dare vita alle <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">tue idee</span>
          </h1>

          <p className="text-sm md:text-base text-slate-550 dark:text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto">
            Progettazione ingegneristica CAD, prototipazione avanzata tramite stampa 3D, sviluppo software personalizzato e organizzazione musicale per i tuoi eventi esclusivi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
            <a 
              href="#servizi" 
              className="w-full sm:w-auto min-w-[160px] bg-gradient-to-r from-violet-600 to-indigo-700 hover:from-violet-500 hover:to-indigo-600 text-white font-sans font-bold py-3 px-6 rounded-2xl shadow-xl shadow-violet-500/30 transition-all duration-200 active:scale-[0.98] text-sm flex items-center justify-center gap-2 group"
            >
              <span>Scopri i nostri Servizi</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a 
              href="#contatti" 
              className="w-full sm:w-auto min-w-[160px] bg-white/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-250 font-sans font-bold py-3 px-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98] text-sm"
            >
              Richiedi Preventivo
            </a>
          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}
      <section id="servizi" className="py-16 md:py-24 max-w-6xl mx-auto px-4 z-10 scroll-mt-6">
        
        {/* Title & Section heading */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-violet-500 font-bold">What we build</span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-950 dark:text-white tracking-tight">
            I Nostri Servizi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans">
            Soluzioni hardware, software e intrattenimento integrati con rigore tecnico ed estetica pulita.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service) => {
            return (
              <div 
                key={service.id} 
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between shadow-xl shadow-slate-100/40 dark:shadow-none hover:shadow-2xl hover:shadow-slate-100 hover:border-violet-150 dark:hover:border-violet-900/30 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  
                  {/* Service Icon with soft theme matches */}
                  <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 border border-violet-100/50 dark:border-violet-900/30 flex items-center justify-center shadow-inner">
                    {service.id === 'CAD_3D' && <Printer className="w-5 h-5" />}
                    {service.id === 'SOFTWARE' && <Code2 className="w-5 h-5" />}
                    {service.id === 'DJ_AUDIO' && <Music className="w-5 h-5" />}
                  </div>

                  {/* Title & short intro */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal font-sans">
                      {service.description}
                    </p>
                  </div>

                  {/* Badges list */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="bg-slate-100 dark:bg-slate-950/70 border border-slate-200/30 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium font-sans px-2 py-0.5 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Actions bottom bar */}
                <div className="mt-8 pt-4 border-t border-slate-50 dark:border-slate-800/40 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1 font-sans cursor-pointer focus:outline-none"
                  >
                    <span>Caratteristiche</span> <Info className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleSelectQuoteService(service.id)}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-sans font-bold py-2 px-3 rounded-xl text-[11px] transition-all flex items-center gap-1 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-violet-500/10"
                  >
                    Contatta
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* DETAILED FEATURES LIST DRAWER: ANCHOR FOCUS FOR USER */}
      <AnimatePresence>
        {selectedService && (
          <ServiceDetailsModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
            onSelectContact={() => handleSelectQuoteService(selectedService.id)}
          />
        )}
      </AnimatePresence>

      {/* FANTABON SHOWCASE SECTION */}
      <section id="fantabon" className="py-20 md:py-28 bg-slate-100/50 dark:bg-slate-900/20 border-y border-slate-150 dark:border-slate-900/60 z-10 scroll-mt-6 relative overflow-hidden">
        {/* Glassmorphic background glows */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-violet-650/8 dark:bg-violet-600/4 blur-3xl rounded-full pointer-events-none z-0"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-indigo-650/8 dark:bg-indigo-600/4 blur-3xl rounded-full pointer-events-none z-0"></div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-1.5 bg-violet-100 dark:bg-violet-950/40 border border-violet-200/50 dark:border-violet-900/30 px-3 py-1 rounded-full text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider shadow-xs select-none">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                Piattaforma Live • ZW Entertainment
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-black text-slate-950 dark:text-white tracking-tight leading-[1.1]">
                FantaBon: La Rivoluzione del Nostro <span className="bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">Fantacalcio</span>
              </h2>

              <p className="text-sm md:text-base text-slate-550 dark:text-slate-350 leading-relaxed font-sans">
                FantaBon è l'applicazione gestionale ufficiale creata per automatizzare, analizzare e rendere dinamica la nostra lega privata. Unendo la passione calcistica alle moderne tecnologie di sviluppo software del laboratorio, elimina i vecchi fogli di calcolo manuali introducendo elaborazioni e calcoli statistici in tempo reale.
              </p>

              {/* Bullet features */}
              <div className="space-y-4 pt-2">
                
                <div className="flex gap-3">
                  <div className="w-10 h-10 shrink-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center text-violet-500 shadow-sm shadow-slate-100 dark:shadow-none">
                    <Layers className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-950 dark:text-white font-display">Excel & Python Live Engine</h4>
                    <p className="text-xs text-slate-550 dark:text-slate-400 mt-0.5 leading-normal font-sans">
                      Algoritmi custom che elaborano flussi di dati in tempo reale estratti dal web, calcolando i voti della giornata ed i bonus/malus all'istante.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 shrink-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center text-violet-500 shadow-sm shadow-slate-100 dark:shadow-none">
                    <Sliders className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-950 dark:text-white font-display">Dashboard Strategica Completa</h4>
                    <p className="text-xs text-slate-550 dark:text-slate-400 mt-0.5 leading-normal font-sans">
                      Gestione delle rose, formazioni live, andamento storico dei punteggi e grafici interattivi accessibili da qualsiasi dispositivo mobile o desktop.
                    </p>
                  </div>
                </div>

              </div>

              {/* Explora Trigger action button: selects the mock app */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4.5">
                <a 
                  href="https://fantabon.ziodanworkshop.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center font-sans bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-95 text-white font-bold py-3.5 px-8 rounded-2xl text-sm transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Entra in FantaBon Live <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button 
                  onClick={() => {
                    const canvasElement = document.getElementById('constellation-bg-canvas');
                    if (canvasElement) {
                      canvasElement.classList.add('animate-pulse');
                      setTimeout(() => canvasElement.classList.remove('animate-pulse'), 1000);
                    }
                  }}
                  className="w-full sm:w-auto text-center font-sans text-xs text-slate-500 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 font-bold flex items-center justify-center gap-1.5 py-2 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-violet-500" /> Impulso magnetico al layout
                </button>
              </div>

            </div>

            {/* Right Interactive Phone Column */}
            <div className="lg:col-span-5 flex justify-center py-6 relative">
              {/* Backglow for Smartphone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-96 bg-violet-600/25 blur-3xl rounded-full z-0 pointer-events-none"></div>
              
              <div className="relative z-10 w-full flex justify-center">
                <FantabonApp />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ COLLAPSIBLE SECTION */}
      <section id="faq" className="py-16 md:py-24 max-w-4xl mx-auto px-4 z-10 scroll-mt-6">
        
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-violet-500 font-bold">Domande frequenti</span>
          <h2 className="text-3xl font-display font-black text-slate-950 dark:text-white tracking-tight">
            Domande & Risposte
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans">
            Tutto ciò che c'è da sapere per collaborare con il laboratorio Ziodan Workshop.
          </p>
        </div>

        {/* Faq Accordion */}
        <div className="space-y-3.5 font-sans">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 shadow-xs shadow-slate-100 dark:shadow-none"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 text-sm font-bold text-slate-900 dark:text-white cursor-pointer select-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-violet-500' : ''}`} />
                </button>

                <div className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-60 border-t border-slate-50 dark:border-slate-800/50 p-5' : 'max-h-0 overflow-hidden'
                }`}>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT & QUOTE FORM SECTION */}
      <section id="contatti" className="py-16 md:py-24 max-w-6xl mx-auto px-4 z-10 scroll-mt-6">
        <div id="contatti-form-anchor" className="scroll-mt-24">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column: Direct and details */}
            <div className="space-y-8">
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-violet-500 font-bold">Contact info</span>
                <h2 className="text-3xl md:text-5xl font-display font-black text-slate-950 dark:text-white tracking-tight">
                  Parliamo del tuo Progetto
                </h2>
                <p className="text-[13px] md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  Sotto a ogni prototipo di metallo o linea di codice c'è un'idea che aspetta di prendere forma. Compila il modulo a destra per parlarmi direttamente.
                </p>
              </div>

              {/* Direct Card info */}
              <div className="space-y-4 font-sans text-sm">
                
                <div className="flex gap-4 p-4.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/45 text-violet-500 flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Invia un'Email</span>
                    <a href="mailto:info@ziodanworkshop.org" className="text-sm font-bold text-slate-950 dark:text-white hover:text-violet-500 hover:underline">
                      info@ziodanworkshop.org
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/45 text-violet-500 flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Telefono</span>
                    <a href="tel:+393518128329" className="text-sm font-bold text-slate-950 dark:text-white hover:text-violet-500 hover:underline">
                      +39 3518128329
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/45 text-violet-500 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">WhatsApp</span>
                    <a href="https://wa.me/390766502670" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-slate-950 dark:text-white hover:text-violet-500 hover:underline">
                      +39 0766502670
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/45 text-violet-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Orario Laboratorio</span>
                    <span className="text-sm font-bold text-slate-950 dark:text-white">
                      Lun - Ven • 09:00 - 18:30 (Online worldwide)
                    </span>
                  </div>
                </div>

              </div>
              
              {/* Coffee note */}
              <div className="p-4 bg-violet-600/5 border border-violet-500/10 rounded-2xl text-[11px] text-slate-400 flex gap-2 font-mono">
                <Clock className="w-4.5 h-4.5 text-violet-500 shrink-0 mt-0.5" />
                <span>
                  Le richieste relative a stampe 3D o progetti software hanno tempistiche di risposta in giornata. I file .STL/.STEP possono essere allegati inviando un'email diretta a <b className="text-violet-400">info@ziodanworkshop.org</b>.
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <ContactForm initialService={quoteServiceType} />

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-900/80 py-12 md:py-16 mt-16 font-sans text-sm">
        <div className="max-w-6xl mx-auto px-4 divide-y divide-slate-100 dark:divide-slate-900/60">
          
          {/* Top Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10">
            
            {/* Box 1 Description */}
            <div className="col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-violet-600 rounded-lg flex items-center justify-center text-white font-display font-black text-sm">
                  ZW
                </div>
                <span className="font-display font-black text-sm text-slate-950 dark:text-white uppercase tracking-wider">
                  Ziodan Workshop
                </span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Il laboratorio creativo dove progettazione tecnologica e intrattenimento si incontrano per dare vita alle tue idee. CAD, Stampa 3D, Software ed Eventi DJ.
              </p>
            </div>

            {/* Box 2 Link Servizi */}
            <div className="space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Servizi</span>
              <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <li><a href="#servizi" className="hover:text-violet-500">Progettazione CAD</a></li>
                <li><a href="#servizi" className="hover:text-violet-500">Modellazione & Stampa 3D</a></li>
                <li><a href="#servizi" className="hover:text-violet-500">Sviluppo Web & Cloud</a></li>
                <li><a href="#servizi" className="hover:text-violet-500">DJ Setup ed Intrattenimento</a></li>
              </ul>
            </div>

            {/* Box 3 Link Contatti */}
            <div className="space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Contatti</span>
              <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <li><a href="#contatti" className="hover:text-violet-500">Invia Messaggio</a></li>
                <li><a href="mailto:info@ziodanworkshop.org" className="hover:text-violet-500">info@ziodanworkshop.org</a></li>
                <li><a href="#faq" className="hover:text-violet-500">FAQ Assistenza</a></li>
                <li><a href="tel:+393518128329" className="hover:text-violet-500">Tel: +39 3518128329</a></li>
                <li><a href="https://wa.me/390766502670" target="_blank" rel="noopener noreferrer" className="hover:text-violet-500">WA: +39 0766502670</a></li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright Block */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-semibold">
            <span className="text-center md:text-left select-none">
              © {new Date().getFullYear()} Ziodan Workshop. Tutti i diritti riservati. Ideato e programmato da Ziodan.
            </span>

            <div className="flex gap-4">
              <a href="#" className="hover:text-violet-500">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-violet-500">Termini di Servizio</a>
              <span>•</span>
              <a href="#" className="hover:text-violet-550 flex items-center gap-1">
                <span>Github</span> <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
