import { useState, useEffect } from 'react';
import { 
  Trophy, 
  Users, 
  Settings, 
  Calendar, 
  UserPlus, 
  Sparkles, 
  ChevronRight, 
  Search, 
  Plus, 
  Check, 
  Play, 
  RotateCcw,
  Zap,
  Flame,
  UserCheck,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { FantabonPlayer, FantabonTeam } from '../types';

// Mock Data
const INITIAL_ROSTER: FantabonPlayer[] = [
  { id: '1', name: 'Maignan', role: 'P', team: 'Milan', fantabonRating: 8.8, cost: 25, lastScore: 6.5 },
  { id: '2', name: 'Theo Hernandez', role: 'D', team: 'Milan', fantabonRating: 9.0, cost: 32, lastScore: 7.0 },
  { id: '3', name: 'Dimarco', role: 'D', team: 'Inter', fantabonRating: 8.9, cost: 28, lastScore: 7.5 },
  { id: '4', name: 'Di Lorenzo', role: 'D', team: 'Napoli', fantabonRating: 8.2, cost: 18, lastScore: 6.0 },
  { id: '5', name: 'Barella', role: 'C', team: 'Inter', fantabonRating: 8.7, cost: 25, lastScore: 6.5 },
  { id: '6', name: 'Calhanoglu', role: 'C', team: 'Inter', fantabonRating: 9.1, cost: 34, lastScore: 8.0 },
  { id: '7', name: 'Pulisic', role: 'C', team: 'Milan', fantabonRating: 8.8, cost: 29, lastScore: 9.5 },
  { id: '8', name: 'Orsolini', role: 'C', team: 'Bologna', fantabonRating: 8.3, cost: 22, lastScore: 5.5 },
  { id: '9', name: 'Lautaro Martinez', role: 'A', team: 'Inter', fantabonRating: 9.5, cost: 65, lastScore: 8.5 },
  { id: '10', name: 'Vlahovic', role: 'A', team: 'Juventus', fantabonRating: 9.2, cost: 58, lastScore: 10.0 },
  { id: '11', name: 'Kvaratskhelia', role: 'A', team: 'Napoli', fantabonRating: 9.1, cost: 48, lastScore: 7.0 },
  { id: '12', name: 'Lookman', role: 'A', team: 'Atalanta', fantabonRating: 8.9, cost: 42, lastScore: 11.5 },
];

const LEAGUE_STANDINGS: FantabonTeam[] = [
  { name: 'Ziodan FC', owner: 'Danilo', points: 64, goalsFor: 72, wins: 19, draws: 7, losses: 8 },
  { name: 'FantaBon United', owner: 'Andrea', points: 58, goalsFor: 64, wins: 17, draws: 7, losses: 10 },
  { name: 'Real Madrink', owner: 'Marco', points: 55, goalsFor: 58, wins: 16, draws: 7, losses: 11 },
  { name: 'Dynamo Boni', owner: 'Bonifacio', points: 51, goalsFor: 55, wins: 14, draws: 9, losses: 11 },
  { name: 'Atletico Ma Non Troppo', owner: 'Luca', points: 48, goalsFor: 51, wins: 13, draws: 9, losses: 12 },
  { name: 'AC Picchia', owner: 'Filippo', points: 39, goalsFor: 44, wins: 11, draws: 6, losses: 17 },
  { name: 'Dream Team Da Noi', owner: 'Gabriele', points: 32, goalsFor: 38, wins: 8, draws: 8, losses: 18 },
];

const TRANSFER_MARKET_POOL: Omit<FantabonPlayer, 'fantabonRating' | 'lastScore'>[] = [
  { id: 'm1', name: 'Dybala', role: 'A', team: 'Roma', cost: 38 },
  { id: 'm2', name: 'Zaccagni', role: 'C', team: 'Lazio', cost: 22 },
  { id: 'm3', name: 'Retegui', role: 'A', team: 'Atalanta', cost: 35 },
  { id: 'm4', name: 'Nico Gonzalez', role: 'A', team: 'Juventus', cost: 26 },
  { id: 'm5', name: 'Frattesi', role: 'C', team: 'Inter', cost: 18 },
  { id: 'm6', name: 'Buongiorno', role: 'D', team: 'Napoli', cost: 20 },
  { id: 'm7', name: 'Gudmundsson', role: 'C', team: 'Fiorentina', cost: 28 },
  { id: 'm8', name: 'Di Gregorio', role: 'P', team: 'Juventus', cost: 18 },
];

export default function FantabonApp() {
  const [activeTab, setActiveTab] = useState<'home' | 'rosa' | 'classifica' | 'mercato'>('home');
  const [lineup, setLineup] = useState<string[]>(['1', '2', '3', '5', '6', '7', '9', '10']); // starting IDs
  const [userCredits, setUserCredits] = useState(128);
  const [myRoster, setMyRoster] = useState<FantabonPlayer[]>(INITIAL_ROSTER);
  const [biddingPlayer, setBiddingPlayer] = useState<typeof TRANSFER_MARKET_POOL[0] | null>(null);
  const [bidAmount, setBidAmount] = useState(0);
  const [auctionLog, setAuctionLog] = useState<string[]>([]);
  const [isBiddingActive, setIsBiddingActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-clear toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const togglePlayerInLineup = (id: string) => {
    if (lineup.includes(id)) {
      setLineup(lineup.filter(item => item !== id));
    } else {
      if (lineup.length >= 11) {
        setToastMessage("Massimo 11 giocatori in campo!");
        return;
      }
      setLineup([...lineup, id]);
    }
  };

  const startAuction = (player: typeof TRANSFER_MARKET_POOL[0]) => {
    setBiddingPlayer(player);
    setBidAmount(player.cost);
    setAuctionLog([`Asta avviata per ${player.name} (${player.role}) - Base d'asta: ${player.cost} crediti.`]);
    setIsBiddingActive(true);
  };

  const placeBid = () => {
    if (bidAmount >= userCredits) {
      setToastMessage("Crediti insufficienti!");
      return;
    }

    const nextBid = bidAmount + 1;
    setBidAmount(nextBid);
    setAuctionLog(prev => [...prev, `Hai rilanciato a ${nextBid} crediti.`]);

    // Simulate opponent response after 800ms
    setTimeout(() => {
      if (Math.random() > 0.4) {
        const opponentBid = nextBid + Math.floor(Math.random() * 3) + 1;
        if (opponentBid < 90) {
          setBidAmount(opponentBid);
          setAuctionLog(prev => [...prev, `Dinamo Boni rilancia a ${opponentBid} crediti.`]);
        } else {
          setAuctionLog(prev => [...prev, `Gli avversari si ritirano! Puoi aggiudicarti il giocatore.`]);
        }
      } else {
        setAuctionLog(prev => [...prev, `Nessun altro rilancio. L'asta sta per chiudersi...`]);
      }
    }, 850);
  };

  const winPlayer = () => {
    if (!biddingPlayer) return;
    if (userCredits < bidAmount) {
      setToastMessage("Crediti insufficienti per riscattare!");
      return;
    }

    setUserCredits(prev => prev - bidAmount);
    const newPlayer: FantabonPlayer = {
      id: biddingPlayer.id,
      name: biddingPlayer.name,
      role: biddingPlayer.role as 'P' | 'D' | 'C' | 'A',
      team: biddingPlayer.team,
      fantabonRating: parseFloat((8.0 + Math.random() * 1.8).toFixed(1)),
      cost: bidAmount,
      lastScore: parseFloat((5.5 + Math.random() * 6).toFixed(1))
    };

    setMyRoster(prev => [...prev, newPlayer]);
    setToastMessage(`${biddingPlayer.name} acquistato con successo!`);
    setBiddingPlayer(null);
    setIsBiddingActive(false);
  };

  const getRoleBadgeColor = (role: 'P' | 'D' | 'C' | 'A') => {
    switch (role) {
      case 'P': return 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
      case 'D': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      case 'C': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'A': return 'bg-red-500/10 text-red-500 border border-red-500/20';
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] h-[640px] bg-slate-950 rounded-[48px] border-[10px] border-slate-800 shadow-2xl overflow-hidden font-sans flex flex-col focus-within:ring-2 focus-within:ring-violet-500">
      
      {/* Dynamic notch / Island */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-30 flex items-center justify-center">
        <div className="w-2.5 h-2.5 bg-slate-900 rounded-full mr-2"></div>
        <div className="w-10 h-1 bg-violet-500/50 rounded-full animate-pulse"></div>
      </div>

      {/* Screen Status Bar */}
      <div className="h-10 bg-slate-950/80 backdrop-blur-md px-6 pt-3 flex justify-between items-center text-[10px] text-slate-400 font-medium select-none z-20 shrink-0">
        <span>11:01</span>
        <div className="flex items-center gap-1.5">
          <Zap className="w-2.5 h-2.5 text-amber-400" />
          <span>5G</span>
          <div className="w-5 h-2.5 border border-slate-700 rounded-sm p-0.5 flex items-center">
            <div className="w-full h-full bg-emerald-500 rounded-2xs"></div>
          </div>
        </div>
      </div>

      {/* Toast Notification inside phone */}
      {toastMessage && (
        <div className="absolute top-12 left-4 right-4 bg-violet-600 border border-violet-500 text-white py-2 px-3 rounded-xl text-xs flex items-center gap-2 shadow-lg animate-bounce z-40">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main app body */}
      <div className="flex-1 overflow-y-auto px-4 pb-16 pt-2 bg-gradient-to-b from-slate-950 to-slate-900">
        
        {/* LIVE PLATFORM BANNER */}
        <a 
          href="https://fantabon.ziodanworkshop.org" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block mx-0.5 mb-4 bg-gradient-to-r from-violet-650/20 to-indigo-650/20 hover:from-violet-600/40 hover:to-indigo-600/40 border border-violet-500/30 hover:border-violet-500/50 py-2 px-3 rounded-xl text-white transition-all duration-300 shadow-md shadow-violet-950/40 group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[9px] font-bold text-violet-300 group-hover:text-white transition-colors">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              App Live in Produzione
            </span>
            <span className="text-[9px] bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/30 group-hover:border-violet-400/40 px-1.5 py-0.5 rounded-md flex items-center gap-0.5 tracking-wide transition-all font-semibold">
              Apri <ExternalLink className="w-2.5 h-2.5 inline" />
            </span>
          </div>
          <span className="block text-[8px] text-slate-400 mt-1 font-medium font-sans leading-normal group-hover:text-slate-350 transition-colors">
            Clicca per accedere alla piattaforma reale su fantabon.ziodanworkshop.org
          </span>
        </a>

        {/* APP HEADER */}
        <div className="flex items-center justify-between mt-2 mb-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400 font-semibold">ZW Entertainment</span>
            <h3 className="text-xl font-display font-bold text-white tracking-tight flex items-center gap-1.5">
              FantaBon <Flame className="w-5 h-5 text-violet-500 fill-violet-500 animate-pulse" />
            </h3>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl py-1 px-2.5 text-right">
            <span className="block text-[8px] uppercase tracking-wide text-slate-400">Crediti</span>
            <span className="text-sm font-mono font-bold text-violet-400">{userCredits} C</span>
          </div>
        </div>

        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* Turn status */}
            <div className="relative overflow-hidden bg-gradient-to-r from-violet-900/40 to-slate-900 border border-violet-500/30 rounded-2xl p-4">
              <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                <Trophy className="w-24 h-24 text-white" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-violet-600/20 text-violet-400 border border-violet-500/30 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Live - Turno 34
                </span>
                <span className="text-[10px] text-slate-400 font-mono">26 Mag 2026</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Danilo Cup • Prossimo Turno</h4>
              <p className="text-[11px] text-slate-300 leading-normal">
                Usa l'Excel Automation Engine di Danilo per raccogliere i dati, schierare e simulare l'incontro!
              </p>

              {/* Match Simulator Box */}
              <div className="mt-4 bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex justify-between items-center text-center">
                <div className="flex-1">
                  <div className="w-7 h-7 bg-purple-900 rounded-full mx-auto mb-1 flex items-center justify-center text-[10px] font-bold text-white border border-purple-500/30">ZW</div>
                  <span className="block text-[9px] font-medium text-white truncate">Ziodan FC</span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="bg-purple-600/20 text-purple-400 border border-purple-500/30 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">VS</span>
                  <span className="text-xs font-mono font-black text-white mt-1">2 - 1</span>
                  <span className="text-[8px] text-slate-500 uppercase font-semibold">Simulated</span>
                </div>

                <div className="flex-1">
                  <div className="w-7 h-7 bg-indigo-950 rounded-full mx-auto mb-1 flex items-center justify-center text-[10px] font-bold text-indigo-400 border border-indigo-500/20">DB</div>
                  <span className="block text-[9px] font-medium text-slate-300 truncate">Dynamo Boni</span>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col">
                <span className="text-[9px] text-slate-400 uppercase font-semibold">Titolari Schierati</span>
                <span className="text-lg font-display font-medium text-white mt-1">
                  {lineup.length} <span className="text-xs text-slate-500">/ 11</span>
                </span>
                <div className="mt-2 text-[9px] text-violet-400 flex items-center gap-1 cursor-pointer" onClick={() => setActiveTab('rosa')}>
                  Gestisci <ChevronRight className="w-2.5 h-2.5" />
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col">
                <span className="text-[9px] text-slate-400 uppercase font-semibold">Posizione Lega</span>
                <span className="text-lg font-display font-medium text-emerald-400 mt-1 flex items-center gap-1">
                  1° <span className="text-[10px] text-slate-400 font-normal">(64 pt)</span>
                </span>
                <div className="mt-2 text-[9px] text-violet-400 flex items-center gap-1 cursor-pointer" onClick={() => setActiveTab('classifica')}>
                  Classifica <ChevronRight className="w-2.5 h-2.5" />
                </div>
              </div>
            </div>

            {/* Interactive Section: Pitch view simulator */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-3">
              <h5 className="text-[11px] uppercase tracking-wider text-slate-400 mb-3 font-semibold">Schieramento in Campo</h5>
              
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-emerald-900/40 bg-radial from-emerald-850 to-emerald-950 p-2 flex flex-col justify-between">
                
                {/* Lines of pitch */}
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-emerald-550/20"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-8 border-b border-x border-emerald-550/20"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-8 border-t border-x border-emerald-550/20"></div>

                {/* Simulated lineup dots */}
                <div className="z-10 flex flex-col justify-between h-full py-1 text-center">
                  
                  {/* Attacco */}
                  <div className="flex justify-around">
                    {myRoster
                      .filter(p => p.role === 'A' && lineup.includes(p.id))
                      .slice(0, 3)
                      .map(p => (
                        <div key={p.id} className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-red-600 border border-white text-[8px] font-bold text-white flex items-center justify-center shadow-lg">
                            {p.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-[8px] text-slate-200 font-semibold bg-slate-950/80 px-1 rounded-sm mt-0.5 max-w-[50px] truncate">{p.name}</span>
                        </div>
                      ))}
                    {myRoster.filter(p => p.role === 'A' && lineup.includes(p.id)).length === 0 && (
                      <span className="text-[9px] text-amber-500/80 font-mono italic">Senza attaccanti!</span>
                    )}
                  </div>

                  {/* Centrocampo */}
                  <div className="flex justify-around">
                    {myRoster
                      .filter(p => p.role === 'C' && lineup.includes(p.id))
                      .slice(0, 4)
                      .map(p => (
                        <div key={p.id} className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-blue-600 border border-white text-[8px] font-bold text-white flex items-center justify-center shadow-lg">
                            {p.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-[8px] text-slate-200 font-semibold bg-slate-950/80 px-1 rounded-sm mt-0.5 max-w-[50px] truncate">{p.name}</span>
                        </div>
                      ))}
                  </div>

                  {/* Difesa */}
                  <div className="flex justify-around">
                    {myRoster
                      .filter(p => p.role === 'D' && lineup.includes(p.id))
                      .slice(0, 4)
                      .map(p => (
                        <div key={p.id} className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-green-600 border border-white text-[8px] font-bold text-white flex items-center justify-center shadow-lg">
                            {p.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-[8px] text-slate-200 font-semibold bg-slate-950/80 px-1 rounded-sm mt-0.5 max-w-[50px] truncate">{p.name}</span>
                        </div>
                      ))}
                  </div>

                  {/* Portiere */}
                  <div className="flex justify-center">
                    {myRoster
                      .filter(p => p.role === 'P' && lineup.includes(p.id))
                      .slice(0, 1)
                      .map(p => (
                        <div key={p.id} className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-yellow-500 border border-white text-[8px] font-bold text-slate-950 flex items-center justify-center shadow-lg">
                            {p.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-[8px] text-slate-200 font-semibold bg-slate-950/80 px-1 rounded-sm mt-0.5 max-w-[50px] truncate">{p.name}</span>
                        </div>
                      ))}
                  </div>

                </div>
              </div>
              <button 
                onClick={() => setToastMessage("Formazione salvata e sincronizzata!")}
                className="w-full mt-3 bg-violet-600 hover:bg-violet-500 active:scale-[0.98] transition-all py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-md shadow-violet-900/30"
              >
                <UserCheck className="w-3.5 h-3.5" /> Salva ed Elabora
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SQUADRA / ROSA */}
        {activeTab === 'rosa' && (
          <div className="space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Rosa Giocatori</h4>
              <span className="text-[10px] font-mono text-slate-500">{myRoster.length} Elementi</span>
            </div>

            <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
              {myRoster.map(player => {
                const isSelected = lineup.includes(player.id);
                return (
                  <div 
                    key={player.id} 
                    onClick={() => togglePlayerInLineup(player.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-violet-950/30 border-violet-500/40' 
                        : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-6 h-6 text-[10px] font-bold rounded-lg flex items-center justify-center ${getRoleBadgeColor(player.role)}`}>
                        {player.role}
                      </span>
                      <div>
                        <span className="block text-xs font-bold text-white tracking-tight">{player.name}</span>
                        <span className="block text-[9px] text-slate-400 font-medium">{player.team} • Ultimo Voto: {player.lastScore}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <span className="block text-[8px] text-slate-500 font-mono">VALUTAZIONE</span>
                        <span className="block text-xs font-mono font-bold text-violet-400">{player.fantabonRating} / 10</span>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-violet-600 border-violet-500 text-white' 
                          : 'border-slate-700 text-transparent'
                      }`}>
                        <Check className="w-2.5 h-2.5 stroke-[4px]" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: CLASSIFICA */}
        {activeTab === 'classifica' && (
          <div className="space-y-3 animate-fadeIn">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Classifica Generale</h4>
            
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-12 gap-1 p-2 bg-slate-950 border-b border-slate-800 text-[8px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="col-span-1 text-center">#</span>
                <span className="col-span-6">SQUADRA</span>
                <span className="col-span-2 text-center">G</span>
                <span className="col-span-3 text-right">PUNTI</span>
              </div>

              <div className="divide-y divide-slate-800/40 max-h-[380px] overflow-y-auto">
                {LEAGUE_STANDINGS.map((team, index) => {
                  const isUser = team.name === 'Ziodan FC';
                  return (
                    <div 
                      key={team.name} 
                      className={`grid grid-cols-12 gap-1 p-2.5 text-xs items-center ${
                        isUser ? 'bg-violet-950/20 text-white font-semibold' : 'text-slate-300'
                      }`}
                    >
                      <span className={`col-span-1 text-center font-mono font-bold ${
                        index === 0 ? 'text-amber-400' : index === 1 ? 'text-slate-400' : index === 2 ? 'text-amber-700' : 'text-slate-500'
                      }`}>
                        {index + 1}
                      </span>
                      <div className="col-span-6 flex flex-col justify-center">
                        <span className={`truncate text-xs ${isUser ? 'text-violet-400' : 'text-white'}`}>{team.name}</span>
                        <span className="text-[8px] text-slate-500 font-medium">All: {team.owner}</span>
                      </div>
                      <span className="col-span-2 text-center font-mono text-slate-400">{team.wins + team.draws + team.losses}</span>
                      <span className="col-span-3 text-right font-mono font-bold text-white">{team.points} p</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TRANSFER MARKET / ASTA */}
        {activeTab === 'mercato' && (
          <div className="space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Fanta-Asta Live</h4>
              <span className="text-[10px] font-semibold text-slate-400">Crediti: <span className="text-violet-400 font-mono font-bold">{userCredits} C</span></span>
            </div>

            {!isBiddingActive ? (
              <div className="space-y-2.5">
                <p className="text-[10px] text-slate-400 leading-relaxed bg-slate-900/30 p-2.5 rounded-xl border border-slate-800/60 flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
                  Partecipa all'asta simulata live del laboratorio di Danilo! Competi per acquistare questi svincolati di valore.
                </p>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {TRANSFER_MARKET_POOL
                    .filter(p => !myRoster.some(r => r.id === p.id))
                    .map(player => (
                      <div 
                        key={player.id} 
                        className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-800 rounded-xl"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 text-[9px] font-bold rounded-md flex items-center justify-center ${getRoleBadgeColor(player.role as 'P'|'D'|'C'|'A')}`}>
                            {player.role}
                          </span>
                          <div>
                            <span className="block text-xs font-bold text-white leading-tight">{player.name}</span>
                            <span className="block text-[8px] text-slate-500 font-mono">{player.team}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="text-right">
                            <span className="block text-[8px] text-slate-500 font-mono">PREZZO BASE</span>
                            <span className="block text-xs font-mono font-bold text-slate-300">{player.cost} C</span>
                          </div>
                          
                          <button 
                            onClick={() => startAuction(player)}
                            className="bg-violet-600/20 text-violet-400 border border-violet-500/30 hover:bg-violet-600 hover:text-white transition-all p-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider"
                          >
                            ASTA
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ) : (
              biddingPlayer && (
                <div className="bg-slate-900/60 border border-violet-500/20 rounded-2xl p-4.5 space-y-4">
                  
                  {/* Active Player Card */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="bg-violet-500/10 text-violet-400 border border-violet-500/20 text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        ASTA CORRENTE
                      </span>
                      <h5 className="text-base font-bold text-white mt-1">{biddingPlayer.name}</h5>
                      <span className="text-[10px] text-slate-400 font-mono">{biddingPlayer.role} • {biddingPlayer.team}</span>
                    </div>

                    <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1.5 text-center">
                      <span className="block text-[8px] text-slate-500">OFFERTA MAX</span>
                      <span className="text-lg font-mono font-black text-amber-500">{bidAmount} C</span>
                    </div>
                  </div>

                  {/* Opponent Bid logs */}
                  <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-2 h-24 overflow-y-auto font-mono text-[9px] text-slate-400 space-y-1">
                    {auctionLog.map((log, i) => (
                      <div key={i} className={`pb-1 ${log.includes('Hai') ? 'text-violet-400' : 'text-slate-400'}`}>
                        &gt; {log}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button 
                      onClick={placeBid}
                      className="flex-1 bg-violet-600 hover:bg-violet-500 active:scale-95 transition-all text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-violet-900/30"
                    >
                      <Plus className="w-4 h-4" /> Rilancia (+1)
                    </button>

                    <button 
                      onClick={winPlayer}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-900/30"
                    >
                      <Check className="w-4 h-4 animate-pulse" /> Aggiudica!
                    </button>
                  </div>

                  <button 
                    onClick={() => {
                      setIsBiddingActive(false);
                      setBiddingPlayer(null);
                    }}
                    className="w-full text-center text-slate-500 hover:text-slate-400 text-[10px] font-semibold flex items-center justify-center gap-1 pt-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Annulla Asta
                  </button>

                </div>
              )
            )}
          </div>
        )}

      </div>

      {/* Screen navigation Footer Bar */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-slate-950/90 backdrop-blur-md border-t border-slate-800/80 px-4 flex justify-around items-center text-slate-400 z-20">
        
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-all focus:outline-none ${
            activeTab === 'home' ? 'text-violet-400 scale-105' : 'hover:text-slate-200'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[8px] font-bold">Turno</span>
        </button>

        <button 
          onClick={() => setActiveTab('rosa')}
          className={`flex flex-col items-center gap-1 transition-all focus:outline-none ${
            activeTab === 'rosa' ? 'text-violet-400 scale-105' : 'hover:text-slate-200'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[8px] font-bold">Sguadra</span>
        </button>

        <button 
          onClick={() => setActiveTab('classifica')}
          className={`flex flex-col items-center gap-1 transition-all focus:outline-none ${
            activeTab === 'classifica' ? 'text-violet-400 scale-105' : 'hover:text-slate-200'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[8px] font-bold">Classifica</span>
        </button>

        <button 
          onClick={() => setActiveTab('mercato')}
          className={`flex flex-col items-center gap-1 transition-all focus:outline-none ${
            activeTab === 'mercato' ? 'text-violet-400 scale-105' : 'hover:text-slate-200'
          }`}
        >
          <UserPlus className="w-5 h-5" />
          <span className="text-[8px] font-bold">Live Asta</span>
        </button>

      </div>

      {/* Bottom curved notch bar indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-700 rounded-full z-30"></div>

    </div>
  );
}
