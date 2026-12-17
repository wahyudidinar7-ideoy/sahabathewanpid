import React from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';

interface NarratorBarProps {
  message: string;
  isSpeaking: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onRepeat: () => void;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  message,
  isSpeaking,
  muted,
  onToggleMute,
  onRepeat,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={onRepeat}
          aria-label="Putar ulang suara narator"
          className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform active:scale-95 ${
            isSpeaking
              ? 'bg-amber-400 text-slate-900 scale-105'
              : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
          }`}
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">Suara Ibu Guru</p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug">
            {message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onRepeat}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4" />
          Ulangi Suara
        </button>
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
            muted
              ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
          }`}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {muted ? 'Suara Mati' : 'Suara Nyala'}
        </button>
      </div>
    </div>
  );
};
