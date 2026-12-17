import React from 'react';
import { Star, Lock, Smile, Heart, Lightbulb, RotateCcw } from 'lucide-react';
import { ANIMALS, CHECKOUT_EMOTIONS, type EmotionChoice } from '../data/curriculumData';
import type { GameProgress } from '../utils/storage';
import { AnimalSvg } from './AnimalSvg';
import { soundEngine } from '../utils/soundEngine';

interface StarAlbumViewProps {
  progress: GameProgress;
  onSelectEmotion: (emotion: EmotionChoice) => void;
  onResetProgress: () => void;
  onNarrate: (text: string) => void;
}

export const StarAlbumView: React.FC<StarAlbumViewProps> = ({
  progress,
  onSelectEmotion,
  onResetProgress,
  onNarrate,
}) => {
  const unlockedCount = ANIMALS.filter((a) => progress.stars >= a.stickerRequirement).length;

  return (
    <div className="space-y-8">
      {/* Header Summary */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Album Bintang & Stiker Sahabat Hewan
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Kumpulkan bintang dari setiap permainan untuk membuka semua stiker hewan darat
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Star className="w-7 h-7 text-amber-500 fill-amber-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Bintang</p>
              <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                {progress.stars}
              </p>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-200" aria-hidden="true" />

          <div>
            <p className="text-xs font-semibold text-slate-500">Stiker Terbuka</p>
            <p className="font-display text-2xl font-extrabold text-emerald-700 tabular-nums">
              {unlockedCount} / {ANIMALS.length}
            </p>
          </div>
        </div>
      </div>

      {/* Sticker Collection Grid */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <h2 className="font-display text-xl font-bold text-slate-900 mb-5">
          Koleksi Stiker Hewan Darat
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {ANIMALS.map((animal) => {
            const unlocked = progress.stars >= animal.stickerRequirement;
            return (
              <button
                key={animal.id}
                type="button"
                onClick={() => {
                  if (unlocked) {
                    soundEngine.playAnimalSound(animal.id);
                    onNarrate(`Stiker ${animal.name} sudah terbuka! ${animal.narratorIntro}`);
                  } else {
                    soundEngine.playTap(0);
                    onNarrate(
                      `Kumpulkan ${animal.stickerRequirement} bintang untuk membuka stiker ${animal.name}!`
                    );
                  }
                }}
                className={`rounded-2xl p-5 border text-center transition-all active:scale-95 flex flex-col items-center justify-center min-h-[180px] ${
                  unlocked
                    ? 'bg-amber-50/60 border-amber-300 hover:bg-amber-50'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="relative">
                  <AnimalSvg
                    animalId={animal.id}
                    silhouette={!unlocked}
                    className="w-24 h-24"
                    animateMode={unlocked ? 'idle' : 'none'}
                  />
                  {!unlocked && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-white/90 border border-slate-300 flex items-center justify-center shadow-xs">
                        <Lock className="w-4 h-4 text-slate-700" />
                      </span>
                    </span>
                  )}
                </div>

                <span className="mt-3 font-display text-lg font-bold text-slate-900">
                  {animal.name}
                </span>
                <span className="text-xs font-medium text-slate-600 mt-0.5 tabular-nums">
                  {unlocked ? 'Terbuka · Ketuk untuk suara' : `Perlu ${animal.stickerRequirement} Bintang`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cek Emosi Digital (Modul Ajar Penutup) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Cek Perasaan Hari Ini (Check-Out)
        </h2>
        <p className="text-sm text-slate-600 mt-1 mb-5">
          Bagaimana perasaanmu setelah bermain bersama sahabat hewan hari ini?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CHECKOUT_EMOTIONS.map((emo) => {
            const isSelected = progress.lastEmotion === emo.id;
            const Icon =
              emo.id === 'senang' ? Smile : emo.id === 'bangga' ? Heart : Lightbulb;
            return (
              <button
                key={emo.id}
                type="button"
                onClick={() => onSelectEmotion(emo)}
                className={`rounded-2xl p-5 border text-left flex items-center gap-4 transition-all active:scale-95 min-h-[84px] ${
                  isSelected
                    ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200'
                    : 'bg-slate-50/70 border-slate-200 hover:border-sky-300 hover:bg-white'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    emo.id === 'senang'
                      ? 'bg-amber-100 text-amber-700'
                      : emo.id === 'bangga'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-slate-900">{emo.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isSelected ? 'Perasaanmu hari ini' : 'Ketuk untuk memilih'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ringkasan Modul Ajar & Reset Guru */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800">
            Selaras Modul Ajar PAUD · TK PGRI Putra Harapan (Kelompok TK B / 5–6 Tahun)
          </p>
          <p>
            Aktivitas selesai: Hewan {progress.animalsCompleted} · Angka {progress.numbersCompleted} · Warna{' '}
            {progress.colorsCompleted} · Beri Makan {progress.feedCompleted}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4" />
          Atur Ulang Bintang
        </button>
      </div>
    </div>
  );
};
