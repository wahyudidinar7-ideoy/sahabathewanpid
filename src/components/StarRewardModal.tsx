import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

interface StarRewardModalProps {
  open: boolean;
  message: string;
  totalStars: number;
  onContinue: () => void;
}

export const StarRewardModal: React.FC<StarRewardModalProps> = ({
  open,
  message,
  totalStars,
  onContinue,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="star-reward-title"
    >
      <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-8 text-center shadow-lg animate-star-pop">
        <div className="mx-auto w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mb-5">
          <Star className="w-14 h-14 text-amber-500 fill-amber-400" />
        </div>

        <h2 id="star-reward-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          Hore! Dapat 1 Bintang!
        </h2>
        <p className="text-base text-slate-600 mb-6 leading-relaxed">
          {message}
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 mb-6 inline-flex items-center gap-2.5">
          <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
          <span className="text-sm font-semibold text-slate-700 tabular-nums">
            Total Bintangmu Sekarang: {totalStars}
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={onContinue}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-lg transition-transform active:scale-95 min-h-[52px]"
          >
            Lanjut Bermain
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
