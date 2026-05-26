import { X, Check, Tag, Cpu, ShieldCheck } from 'lucide-react';
import { ServiceDetail } from '../types';

interface ServiceDetailsModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
  onSelectContact: () => void;
}

export default function ServiceDetailsModal({ service, onClose, onSelectContact }: ServiceDetailsModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity"
      ></div>

      {/* Box */}
      <div 
        id="service-details-dialog"
        className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl z-10 transition-all font-sans"
      >
        {/* Header decoration */}
        <div className="h-2 bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-600"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Chiudi dettagli"
          className="absolute top-4 right-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 p-2 rounded-full transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 md:p-8 space-y-6">
          {/* Header titles */}
          <div className="space-y-2">
            <span className="inline-flex gap-1 items-center bg-violet-100 dark:bg-violet-900/35 text-violet-600 dark:text-violet-400 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
              {service.id === 'CAD_3D' ? 'Hardware & Design' : service.id === 'SOFTWARE' ? 'Software & Cloud' : 'Musica & Intrattenimento'}
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-black text-slate-950 dark:text-white tracking-tight">
              {service.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              {service.description}
            </p>
          </div>

          {/* Long narrative */}
          <div className="prose prose-slate dark:prose-invert prose-sm max-w-none text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            <p className="whitespace-pre-line">{service.longDescription}</p>
          </div>

          {/* Grid section */}
          <div className="grid md:grid-cols-2 gap-6 pt-2">
            
            {/* Left: Key features list */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-violet-500" /> Caratteristiche Chiave
              </h4>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mt-0.5 shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Technical specifications */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-violet-500" /> Specifiche Tecniche
              </h4>
              <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 divide-y divide-slate-100 dark:divide-slate-800 font-mono text-[11px]">
                {service.specs.map((spec, i) => (
                  <div key={i} className="flex justify-between py-1.5 first:pt-0 last:pb-0">
                    <span className="text-slate-400 uppercase font-semibold">{spec.label}</span>
                    <span className="text-slate-700 dark:text-slate-250 text-right max-w-[150px] truncate">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-sans">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Garanzia di qualità Ziodan Workshop</span>
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              <button
                onClick={onClose}
                className="flex-1 md:flex-none font-sans bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-2.5 px-5 rounded-xl text-xs transition-all"
              >
                Chiudi
              </button>
              <button
                onClick={() => {
                  onSelectContact();
                  onClose();
                }}
                className="flex-1 md:flex-none font-sans bg-violet-600 hover:bg-violet-500 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-all shadow-md shadow-violet-500/15"
              >
                Invia Richiesta per questo servizio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
