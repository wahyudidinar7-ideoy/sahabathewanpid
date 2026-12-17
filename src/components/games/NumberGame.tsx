import React, { useState, useEffect, useCallback } from 'react';
import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { ANIMALS, NUMBER_WORDS_ID, type AnimalInfo } from '../../data/curriculumData';
import { AnimalSvg } from '../AnimalSvg';
import { FoodSvg } from '../FoodAndObjectsSvg';
import { soundEngine } from '../../utils/soundEngine';

interface NumberGameProps {
  onNarrate: (text: string) => void;
  onEarnStar: (reason: string, onAfterContinue?: () => void) => void;
}

type NumberMode = 'countAnimals' | 'feedNumber';

export const NumberGame: React.FC<NumberGameProps> = ({ onNarrate, onEarnStar }) => {
  const [mode, setMode] = useState<NumberMode>('countAnimals');

  // Mode 1: Count 1-10 animals
  const [targetCount, setTargetCount] = useState<number>(4);
  const [targetAnimal, setTargetAnimal] = useState<AnimalInfo>(ANIMALS[3]);
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);
  const [roundSolved, setRoundSolved] = useState(false);

  // Mode 2: Give exact food count 1-10
  const [feedTargetCount, setFeedTargetCount] = useState<number>(5);
  const [feedAnimal, setFeedAnimal] = useState<AnimalInfo>(ANIMALS[3]);
  const [bowlCount, setBowlCount] = useState<number>(0);
  const [feedSolved, setFeedSolved] = useState(false);

  const setupCountRound = useCallback((speakNow = true) => {
    const count = Math.floor(Math.random() * 9) + 2; // 2 to 10
    const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    setTargetCount(count);
    setTargetAnimal(animal);
    setTappedIndices([]);
    setRoundSolved(false);
    if (speakNow) {
      onNarrate(`Ayo hitung ada berapa ekor ${animal.name} di padang rumput! Ketuk satu per satu lalu pilih angkanya.`);
    }
  }, [onNarrate]);

  const setupFeedNumberRound = useCallback((speakNow = true) => {
    const count = Math.floor(Math.random() * 8) + 2; // 2 to 9
    const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    setFeedTargetCount(count);
    setFeedAnimal(animal);
    setBowlCount(0);
    setFeedSolved(false);
    if (speakNow) {
      onNarrate(`${animal.name} ingin makan ${NUMBER_WORDS_ID[count]} makanan! Ayo tambahkan sampai berjumlah ${count} ya.`);
    }
  }, [onNarrate]);

  useEffect(() => {
    if (mode === 'countAnimals') {
      setupCountRound(true);
    } else {
      setupFeedNumberRound(true);
    }
  }, [mode, setupCountRound, setupFeedNumberRound]);

  const handleTapAnimalItem = (idx: number) => {
    if (roundSolved) return;
    if (tappedIndices.includes(idx)) {
      soundEngine.playTap(0);
      return;
    }
    const nextTapped = [...tappedIndices, idx];
    setTappedIndices(nextTapped);
    const num = nextTapped.length;
    soundEngine.playCountNote(num);
    soundEngine.speak(NUMBER_WORDS_ID[num] || String(num));
  };

  const handleSelectNumber = (num: number) => {
    if (roundSolved) return;
    if (num === targetCount) {
      setRoundSolved(true);
      soundEngine.playAnimalSound(targetAnimal.id);
      onEarnStar(
        `Hebat! Ada ${targetCount} (${NUMBER_WORDS_ID[targetCount]}) ekor ${targetAnimal.name}.`,
        () => setupCountRound(true)
      );
    } else {
      soundEngine.playGentleTryAgain();
      onNarrate(`Itu angka ${NUMBER_WORDS_ID[num]}. Yuk ketuk gambar ${targetAnimal.name} satu per satu untuk menghitung lagi!`);
    }
  };

  const handleAddFood = () => {
    if (feedSolved || bowlCount >= 10) return;
    const next = bowlCount + 1;
    setBowlCount(next);
    soundEngine.playCountNote(next);
    soundEngine.speak(NUMBER_WORDS_ID[next] || String(next));
  };

  const handleRemoveFood = () => {
    if (feedSolved || bowlCount <= 0) return;
    const next = bowlCount - 1;
    setBowlCount(next);
    soundEngine.playTap(-2);
    if (next > 0) {
      soundEngine.speak(NUMBER_WORDS_ID[next] || String(next));
    }
  };

  const handleCheckFeedCount = () => {
    if (feedSolved) return;
    if (bowlCount === feedTargetCount) {
      setFeedSolved(true);
      soundEngine.playAnimalSound(feedAnimal.id);
      onEarnStar(
        `Tepat sekali! Kamu memberi ${feedTargetCount} makanan untuk ${feedAnimal.name}.`,
        () => setupFeedNumberRound(true)
      );
    } else if (bowlCount < feedTargetCount) {
      soundEngine.playGentleTryAgain();
      onNarrate(`Baru ada ${bowlCount}. ${feedAnimal.name} minta ${feedTargetCount}, yuk tambah lagi!`);
    } else {
      soundEngine.playGentleTryAgain();
      onNarrate(`Wah ada ${bowlCount}, kebanyakan sedikit! Tekan Kurangi sampai berjumlah ${feedTargetCount} ya.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Belajar Angka & Membilang (1–10)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Ketuk sahabat hewan untuk menghitung satu per satu dengan suara ceria
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-200/75 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('countAnimals')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'countAnimals'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Hitung Hewan (1–10)
          </button>
          <button
            type="button"
            onClick={() => setMode('feedNumber')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'feedNumber'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Hitung Makanan
          </button>
        </div>
      </div>

      {mode === 'countAnimals' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Ada berapa ekor {targetAnimal.name}?
              </h2>
              <p className="text-sm text-slate-600">
                Ketuk setiap {targetAnimal.name} di bawah ini untuk menghitung bersama · Terhitung:{' '}
                <strong className="text-sky-700 tabular-nums">{tappedIndices.length}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTappedIndices([])}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              Hitung Ulang
            </button>
          </div>

          {/* Interactive Meadow */}
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-3xl p-6 min-h-[220px] flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {Array.from({ length: targetCount }).map((_, idx) => {
              const orderIndex = tappedIndices.indexOf(idx);
              const isTapped = orderIndex !== -1;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTapAnimalItem(idx)}
                  className={`relative rounded-2xl p-3 transition-transform active:scale-90 ${
                    isTapped
                      ? 'bg-white ring-2 ring-emerald-500 shadow-xs -translate-y-1'
                      : 'hover:bg-white/70'
                  }`}
                >
                  <AnimalSvg
                    animalId={targetAnimal.id}
                    className="w-20 h-20 sm:w-24 sm:h-24"
                    animateMode={isTapped ? 'hop' : 'none'}
                  />
                  {isTapped && (
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-600 text-white font-display font-bold text-base flex items-center justify-center shadow-sm tabular-nums">
                      {orderIndex + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Number Keypad 1 - 10 */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3 text-center">
              Pilih Angka yang Benar (1–10):
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                const isSolvedTarget = roundSolved && num === targetCount;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleSelectNumber(num)}
                    className={`rounded-2xl py-4 px-2 font-display text-2xl font-extrabold tabular-nums border transition-all active:scale-95 min-h-[64px] flex flex-col items-center justify-center ${
                      isSolvedTarget
                        ? 'bg-emerald-600 border-emerald-700 text-white shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-amber-100 hover:border-amber-400'
                    }`}
                  >
                    <span>{num}</span>
                    <span className={`text-[11px] font-semibold mt-0.5 ${isSolvedTarget ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {NUMBER_WORDS_ID[num]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mode === 'feedNumber' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Target Animal */}
            <div className="lg:col-span-5 bg-amber-50/60 border border-amber-100 rounded-3xl p-6 flex flex-col items-center text-center">
              <AnimalSvg
                animalId={feedAnimal.id}
                className="w-40 h-40"
                animateMode={feedSolved ? 'hop' : 'idle'}
              />
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-3">
                Beri {feedAnimal.name} Makan
              </h2>
              <p className="text-base text-slate-700 mt-2">
                Permintaan:{' '}
                <strong className="font-display text-3xl text-amber-700 tabular-nums mx-1">
                  {feedTargetCount}
                </strong>
                <span>({NUMBER_WORDS_ID[feedTargetCount]})</span>
              </p>
            </div>

            {/* Right: Bowl & Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 min-h-[180px] flex flex-col items-center justify-center">
                <div className="flex flex-wrap items-center justify-center gap-2 min-h-[84px]">
                  {bowlCount === 0 ? (
                    <p className="text-sm text-slate-500">
                      Mangkuk masih kosong. Tekan tombol + Tambah di bawah!
                    </p>
                  ) : (
                    Array.from({ length: bowlCount }).map((_, idx) => (
                      <div key={idx} className="animate-star-pop flex flex-col items-center">
                        <FoodSvg foodId={feedAnimal.favoriteFood} className="w-12 h-12" />
                      </div>
                    ))
                  )}
                </div>
                <p className="mt-4 font-display text-lg font-bold text-slate-800 tabular-nums">
                  Isi Mangkuk: {bowlCount} {bowlCount > 0 ? `(${NUMBER_WORDS_ID[bowlCount]})` : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={handleRemoveFood}
                  disabled={bowlCount === 0 || feedSolved}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-45 text-slate-800 font-bold text-base transition-transform active:scale-95 min-h-[56px]"
                >
                  <Minus className="w-5 h-5" />
                  Kurangi 1
                </button>
                <button
                  type="button"
                  onClick={handleAddFood}
                  disabled={bowlCount >= 10 || feedSolved}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 disabled:opacity-45 text-slate-900 font-bold text-base transition-transform active:scale-95 min-h-[56px]"
                >
                  <Plus className="w-5 h-5" />
                  Tambah 1
                </button>
                <button
                  type="button"
                  onClick={handleCheckFeedCount}
                  disabled={feedSolved}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 text-white font-bold text-base transition-transform active:scale-95 min-h-[56px]"
                >
                  <Check className="w-5 h-5" />
                  Periksa Jumlah
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
