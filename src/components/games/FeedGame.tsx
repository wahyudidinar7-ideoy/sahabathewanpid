import React, { useState, useEffect, useCallback } from 'react';
import { Check, Sparkles, Droplets } from 'lucide-react';
import { ANIMALS, FOODS, type AnimalInfo, type FoodId } from '../../data/curriculumData';
import { AnimalSvg } from '../AnimalSvg';
import { FoodSvg } from '../FoodAndObjectsSvg';
import { soundEngine } from '../../utils/soundEngine';

interface FeedGameProps {
  onNarrate: (text: string) => void;
  onEarnStar: (reason: string, onAfterContinue?: () => void) => void;
}

export const FeedGame: React.FC<FeedGameProps> = ({ onNarrate, onEarnStar }) => {
  const [animal, setAnimal] = useState<AnimalInfo>(ANIMALS[3]);
  const [fed, setFed] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const [watered, setWatered] = useState(false);
  const [draggingFood, setDraggingFood] = useState<FoodId | null>(null);
  const [isOverBowl, setIsOverBowl] = useState(false);

  const setupRound = useCallback((speakNow = true) => {
    const next = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    setAnimal(next);
    setFed(false);
    setCleaned(false);
    setWatered(false);
    setDraggingFood(null);
    setIsOverBowl(false);
    if (speakNow) {
      onNarrate(
        `${next.name} sedang lapar! Makanan apa yang disukai ${next.name}? Tarik atau ketuk makanannya ya!`
      );
    }
  }, [onNarrate]);

  useEffect(() => {
    setupRound(true);
  }, [setupRound]);

  const handleGiveFood = (foodId: FoodId) => {
    if (fed) return;
    if (foodId === animal.favoriteFood) {
      setFed(true);
      soundEngine.playAnimalSound(animal.id);
      onNarrate(
        `Nyam nyam! ${animal.name} suka sekali! Sekarang ayo bantu bersihkan kandang dan beri air minum agar ${animal.name} sehat.`
      );
    } else {
      soundEngine.playGentleTryAgain();
      const foodObj = FOODS.find((f) => f.id === foodId);
      onNarrate(
        `Hmm, ${animal.name} adalah ${animal.diet.toLowerCase()}, kurang cocok makan ${foodObj?.name.toLowerCase()}. Yuk pilih makanan kesukaannya!`
      );
    }
  };

  const handleCareAction = (type: 'clean' | 'water') => {
    if (!fed) return;
    soundEngine.playTap(3);
    const nextClean = type === 'clean' ? true : cleaned;
    const nextWater = type === 'water' ? true : watered;
    setCleaned(nextClean);
    setWatered(nextWater);

    if (nextClean && nextWater) {
      onEarnStar(
        `Anak penyayang! Kamu sudah memberi makan ${animal.name}, membersihkan kandangnya, dan memberi air minum.`,
        () => setupRound(true)
      );
    } else if (type === 'clean') {
      onNarrate(`Kandang sudah bersih! Tinggal beri air minum segar untuk ${animal.name}.`);
    } else {
      onNarrate(`Segar sekali air minumnya! Jangan lupa bersihkan kandangnya ya.`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Beri Aku Makan & Sayang Hewan
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Tarik atau ketuk makanan yang tepat lalu jaga kebersihan kandang sahabat hewan
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Hungry Animal & Bowl Dropzone */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between text-center shadow-xs">
          <div className="w-full">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {animal.name}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {animal.diet} · {animal.dietDesc}
            </p>
          </div>

          <div className="my-5">
            <AnimalSvg
              animalId={animal.id}
              className="w-44 h-44"
              animateMode={fed ? 'hop' : 'idle'}
            />
          </div>

          {/* Drop Zone Bowl */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsOverBowl(true);
            }}
            onDragLeave={() => setIsOverBowl(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsOverBowl(false);
              const dropped = (e.dataTransfer.getData('text/plain') as FoodId) || draggingFood;
              if (dropped) {
                handleGiveFood(dropped);
              }
            }}
            className={`w-full rounded-2xl border-2 border-dashed p-5 transition-colors flex flex-col items-center justify-center min-h-[118px] ${
              fed
                ? 'bg-emerald-50 border-emerald-400'
                : isOverBowl
                  ? 'bg-amber-50 border-amber-500'
                  : 'bg-slate-50 border-slate-300'
            }`}
          >
            {fed ? (
              <div className="flex items-center gap-3">
                <FoodSvg foodId={animal.favoriteFood} className="w-14 h-14" />
                <div className="text-left">
                  <p className="font-display text-lg font-bold text-emerald-800">
                    Kenyang & Senang!
                  </p>
                  <p className="text-xs text-emerald-700">
                    Lanjutkan merawat kandang di sebelah kanan
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm font-semibold text-slate-600">
                Letakkan makanan di mangkuk ini (atau ketuk kartu makanan)
              </p>
            )}
          </div>
        </div>

        {/* Right: Food Cards OR Care Steps */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-center shadow-xs">
          {!fed ? (
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-4">
                Pilih Makanan yang Tepat:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {FOODS.map((food) => (
                  <button
                    key={food.id}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      setDraggingFood(food.id);
                      e.dataTransfer.setData('text/plain', food.id);
                    }}
                    onDragEnd={() => setDraggingFood(null)}
                    onClick={() => handleGiveFood(food.id)}
                    className="rounded-2xl p-5 border border-slate-200 bg-slate-50/70 hover:bg-amber-50 hover:border-amber-400 transition-all active:scale-95 flex flex-col items-center text-center cursor-grab active:cursor-grabbing min-h-[164px]"
                  >
                    <FoodSvg foodId={food.id} className="w-20 h-20" />
                    <span className="mt-3 font-display text-lg font-bold text-slate-900">
                      {food.name}
                    </span>
                    <span className="text-xs text-slate-500 mt-0.5">
                      {food.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Ayo Rawat {animal.name}!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Menyayangi makhluk ciptaan Tuhan dengan menjaga kebersihan dan memberi minum
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button
                  type="button"
                  disabled={cleaned}
                  onClick={() => handleCareAction('clean')}
                  className={`rounded-2xl p-5 border text-left flex items-center justify-between gap-4 transition-all active:scale-98 min-h-[84px] ${
                    cleaned
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cleaned ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-700'}`}>
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold">Bersihkan Kandang</p>
                      <p className="text-sm text-slate-600">Supaya {animal.name} tinggal dengan nyaman</p>
                    </div>
                  </div>
                  {cleaned && <Check className="w-6 h-6 text-emerald-600 shrink-0" />}
                </button>

                <button
                  type="button"
                  disabled={watered}
                  onClick={() => handleCareAction('water')}
                  className={`rounded-2xl p-5 border text-left flex items-center justify-between gap-4 transition-all active:scale-98 min-h-[84px] ${
                    watered
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${watered ? 'bg-emerald-600 text-white' : 'bg-sky-100 text-sky-700'}`}>
                      <Droplets className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold">Beri Air Minum Segar</p>
                      <p className="text-sm text-slate-600">Agar {animal.name} tidak kehausan</p>
                    </div>
                  </div>
                  {watered && <Check className="w-6 h-6 text-emerald-600 shrink-0" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
