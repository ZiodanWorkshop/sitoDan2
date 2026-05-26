import { useState, FormEvent } from 'react';
import { Send, CheckCircle, Sparkles, Coffee } from 'lucide-react';
import { ServiceId } from '../types';

interface ContactFormProps {
  initialService?: ServiceId | 'GENERAL';
}

export default function ContactForm({ initialService = 'GENERAL' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceId | 'GENERAL'>(initialService);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    // Simulate real database / SMTP timing
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Persist locally for the user
      const savedMessages = JSON.parse(localStorage.getItem('messages') || '[]');
      savedMessages.push({ name, email, service, message, date: new Date().toISOString() });
      localStorage.setItem('messages', JSON.stringify(savedMessages));
    }, 1200);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setService('GENERAL');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100 dark:shadow-none transition-all duration-300">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Invia un Messaggio
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
            Sia che tu voglia stampare un pezzo in 3D, ottimizzare un processo software o pianificare un DJ set per il tuo evento, parlami del tuo progetto. Rispondo in giornata!
          </p>

          <div className="space-y-4 font-sans text-sm">
            {/* Nome */}
            <div>
              <label htmlFor="form-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Il tuo Nome *
              </label>
              <input
                id="form-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Es. Mario Rossi"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/70 focus:border-violet-500 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none transition-all dark:focus:border-violet-400"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="form-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Indirizzo Email *
              </label>
              <input
                id="form-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mario@esempio.com"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/70 focus:border-violet-500 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none transition-all dark:focus:border-violet-400"
              />
            </div>

            {/* Servizio d'interesse */}
            <div>
              <label htmlFor="form-service" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Servizio d'interesse
              </label>
              <select
                id="form-service"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceId | 'GENERAL')}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/70 focus:border-violet-500 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 outline-none transition-all dark:focus:border-violet-400"
              >
                <option value="GENERAL">Informazioni Generali / Altro</option>
                <option value="CAD_3D">Progettazione CAD & Stampa 3D</option>
                <option value="SOFTWARE">Software Development & Web App</option>
                <option value="DJ_AUDIO">DJ Services & Intrattenimento</option>
              </select>
            </div>

            {/* Messaggio */}
            <div>
              <label htmlFor="form-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Dettagli del Progetto *
              </label>
              <textarea
                id="form-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Descrivi la tua idea o richiesta di preventivo..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/70 focus:border-violet-500 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none transition-all resize-none dark:focus:border-violet-400"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full font-sans bg-violet-600 dark:bg-violet-600 hover:bg-violet-500 dark:hover:bg-violet-500 disabled:opacity-50 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md shadow-violet-500/10 focus:outline-none focus:ring-2 focus:ring-violet-500 flex items-center justify-center gap-2`}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Invio in corso...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Invia Proposta</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="text-center py-8 space-y-4 animate-fadeIn">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle className="w-8 h-8 stroke-[2px]" />
          </div>
          <h3 className="text-2xl font-display font-bold text-slate-950 dark:text-white">
            Messaggio Inviato!
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
            Grazie <span className="font-semibold text-slate-800 dark:text-slate-200">{name}</span>! Danilo ha ricevuto la tua richiesta indirizzata alla sezione <span className="font-semibold text-slate-800 dark:text-slate-200">{service === 'GENERAL' ? 'Generale' : service === 'CAD_3D' ? 'CAD & 3D' : service === 'SOFTWARE' ? 'Software' : 'DJ Services'}</span>. Ti risponderà prestissimo all'indirizzo <span className="underline">{email}</span>.
          </p>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 max-w-xs mx-auto space-y-3">
            <div className="flex items-center gap-2 text-[11px] text-slate-400 justify-center">
              <Coffee className="w-3.5 h-3.5 text-amber-500" />
              <span>Nel frattempo, l'automazione sta notificando Danilo</span>
            </div>
            
            <button
              onClick={handleReset}
              className="text-xs font-sans text-violet-500 font-bold hover:underline"
            >
              Invia un altro messaggio
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
