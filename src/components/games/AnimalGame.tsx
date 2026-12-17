import React, { useState, useEffect, useCallback } from 'react';
import { Volume2, Footprints, HelpCircle, Check } from 'lucide-react';
import { ANIMALS, type AnimalInfo } from '../../data/curriculumData';
import { AnimalSvg } from '../AnimalSvg';
import { soundEngine } from '../../utils/soundEngine';

interface AnimalGameProps {
  onNarrate: (text: string) => void;
  onEarnStar: (reason: string, onAfterContinue?: () => void) => void;
}

type AnimalMode = 'explore' | 'quiz' | 'legs';

function pickRandomQuizOptions(target: AnimalInfo): AnimalInfo[] {
  const others = ANIMALS.filter((a) => a.id !== target.id);
  const shuffled = [...others].sort(() => Math.random() - 0.5).slice(0, 2);
  return [target, ...shuffled].sort(() => Math.random() - 0.5);
}

export const AnimalGame: React.FC<AnimalGameProps> = ({ onNarrate, onEarnStar }) => {
  const [mode, setMode] = useState<AnimalMode>('explore');
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalInfo>(ANIMALS[0]);
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  // Quiz state
  const [quizTarget, setQuizTarget] = useState<AnimalInfo>(ANIMALS[0]);
  const [quizOptions, setQuizOptions] = useState<AnimalInfo[]>(() => pickRandomQuizOptions(ANIMALS[0]));
  const [quizRevealed, setQuizRevealed] = useState(false);
  const [wrongIds, setWrongIds] = useState<string[]>([]);

  // Legs sorting state
  const [legsTarget, setLegsTarget] = useState<AnimalInfo>(ANIMALS[0]);
  const [legsFeedback, setLegsFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const triggerAnimation = (id: string) => {
    setAnimatingId(id);
    window.setTimeout(() => {
      setAnimatingId((prev) => (prev === id ? null : prev));
    }, 700);
  };

  const setupNewQuiz = useCallback((speakNow = true) => {
    const next = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    setQuizTarget(next);
    setQuizOptions(pickRandomQuizOptions(next));
    setQuizRevealed(false);
    setWrongIds([]);
    if (speakNow) {
      soundEngine.playAnimalSound(next.id);
      onNarrate('Dengarkan suaranya dan lihat siluetnya! Hewan darat apakah ini?');
    }
  }, [onNarrate]);

  const setupNewLegsRound = useCallback((speakNow = true) => {
    const next = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    setLegsTarget(next);
    setLegsFeedback('idle');
    if (speakNow) {
      onNarrate(`Lihat gambar ${next.name}! Menurutmu, ${next.name} berkaki dua atau berkaki empat?`);
    }
  }, [onNarrate]);

  useEffect(() => {
    if (mode === 'explore') {
      onNarrate('Ketuk gambar hewan darat untuk mendengar suara dan mengenal ciri-cirinya!');
    } else if (mode === 'quiz') {
      setupNewQuiz(true);
    } else if (mode === 'legs') {
      setupNewLegsRound(true);
    }
  }, [mode, onNarrate, setupNewQuiz, setupNewLegsRound]);

  const handleSelectExplore = (animal: AnimalInfo) => {
    setSelectedAnimal(animal);
    triggerAnimation(animal.id);
    soundEngine.playAnimalSound(animal.id);
    window.setTimeout(() => {
      onNarrate(animal.narratorIntro);
    }, 550);
  };

  const handleImitateMotion = (animal: AnimalInfo) => {
    triggerAnimation(animal.id);
    soundEngine.playTap(2);
    onNarrate(`Ayo tirukan gerakan ${animal.name}: ${animal.movement}! Satu, dua, tiga, seru sekali!`);
  };

  const handleQuizAnswer = (choice: AnimalInfo) => {
    if (quizRevealed) return;
    if (choice.id === quizTarget.id) {
      setQuizRevealed(true);
      triggerAnimation(choice.id);
      soundEngine.playAnimalSound(choice.id);
      onEarnStar(
        `Pintar! Kamu berhasil menebak suara dan siluet ${choice.name}.`,
        () => setupNewQuiz(true)
      );
    } else {
      soundEngine.playGentleTryAgain();
      setWrongIds((prev) => [...prev, choice.id]);
      onNarrate(`Itu ${choice.name}. Yuk dengarkan suara hewan misterius sekali lagi dan coba pilih yang lain!`);
    }
  };

  const handleLegsAnswer = (legs: 2 | 4) => {
    if (legsFeedback === 'correct') return;
    if (legs === legsTarget.legs) {
      setLegsFeedback('correct');
      triggerAnimation(legsTarget.id);
      soundEngine.playAnimalSound(legsTarget.id);
      onEarnStar(
        `Benar! ${legsTarget.name} memiliki ${legsTarget.legs} kaki untuk ${legsTarget.movement.toLowerCase()}.`,
        () => setupNewLegsRound(true)
      );
    } else {
      setLegsFeedback('wrong');
      soundEngine.playGentleTryAgain();
      onNarrate(`Coba hitung pelan-pelan kaki ${legsTarget.name} pada gambar ya. Yuk pilih lagi!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Mengenal Sahabat Hewan Darat
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Jelajahi suara, gerakan, dan ciri fisik binatang ciptaan Tuhan
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-200/75 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'explore'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Jelajah Hewan
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'quiz'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Tebak Suara & Siluet
          </button>
          <button
            type="button"
            onClick={() => setMode('legs')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'legs'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Kaki 2 vs Kaki 4
          </button>
        </div>
      </div>

      {/* MODE 1: EXPLORE */}
      {mode === 'explore' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Spotlight Stage */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-xs">
            <div className="w-full bg-emerald-50/70 rounded-2xl py-6 px-4 mb-5 flex flex-col items-center justify-center">
              <AnimalSvg
                animalId={selectedAnimal.id}
                className="w-44 h-44 sm:w-48 sm:h-48"
                animateMode={animatingId === selectedAnimal.id ? 'hop' : 'idle'}
              />
              <span className="mt-2 font-display text-lg font-bold text-emerald-800">
                "{selectedAnimal.soundText}"
              </span>
            </div>

            <h2 className="font-display text-3xl font-bold text-slate-900">
              {selectedAnimal.name}
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-1">
              Berkaki {selectedAnimal.legs} · {selectedAnimal.diet} · {selectedAnimal.habitatSize}
            </p>

            <div className="w-full mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-left text-sm text-slate-700">
              <p><strong className="text-slate-900">Ciri Fisik:</strong> {selectedAnimal.skinDesc}</p>
              <p><strong className="text-slate-900">Cara Bergerak:</strong> {selectedAnimal.movement}</p>
              <p><strong className="text-slate-900">Makanan:</strong> {selectedAnimal.dietDesc}</p>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => handleSelectExplore(selectedAnimal)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-transform active:scale-95 min-h-[48px]"
              >
                <Volume2 className="w-4 h-4" />
                Dengar Suara
              </button>
              <button
                type="button"
                onClick={() => handleImitateMotion(selectedAnimal)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold text-sm transition-transform active:scale-95 min-h-[48px]"
              >
                <Footprints className="w-4 h-4" />
                Tirukan Gerak
              </button>
            </div>
          </div>

          {/* 8 Animal Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ANIMALS.map((animal) => {
              const isSelected = selectedAnimal.id === animal.id;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => handleSelectExplore(animal)}
                  className={`group rounded-2xl p-4 flex flex-col items-center text-center transition-all active:scale-95 min-h-[156px] border ${
                    isSelected
                      ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200'
                      : 'bg-white border-slate-200 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  <AnimalSvg
                    animalId={animal.id}
                    className="w-24 h-24"
                    animateMode={animatingId === animal.id ? 'wiggle' : 'none'}
                  />
                  <span className="mt-2 font-display text-lg font-bold text-slate-900">
                    {animal.name}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5">
                    {animal.soundText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: QUIZ TEBAK SUARA & SILUET */}
      {mode === 'quiz' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl py-8 px-6 mb-8 flex flex-col items-center">
              <AnimalSvg
                animalId={quizTarget.id}
                silhouette={!quizRevealed}
                className="w-44 h-44 sm:w-52 sm:h-52"
                animateMode={quizRevealed ? 'hop' : 'idle'}
              />

              <button
                type="button"
                onClick={() => {
                  soundEngine.playAnimalSound(quizTarget.id);
                  onNarrate('Dengarkan baik-baik! Suara hewan apakah itu?');
                }}
                className="mt-4 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-base transition-transform active:scale-95 min-h-[48px]"
              >
                <Volume2 className="w-5 h-5" />
                Putar Suara Misterius
              </button>

              {quizRevealed && (
                <p className="mt-4 font-display text-2xl font-bold text-emerald-700">
                  Benar! Ini adalah {quizTarget.name}!
                </p>
              )}
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-5">
              Pilih Sahabat Hewan yang Tepat:
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {quizOptions.map((option) => {
                const isWrong = wrongIds.includes(option.id);
                const isCorrect = quizRevealed && option.id === quizTarget.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={quizRevealed}
                    onClick={() => handleQuizAnswer(option)}
                    className={`rounded-2xl p-5 flex flex-col items-center border transition-all active:scale-95 min-h-[176px] ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                        : isWrong
                          ? 'bg-rose-50/70 border-rose-200 opacity-60'
                          : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                    }`}
                  >
                    <AnimalSvg animalId={option.id} className="w-28 h-28" />
                    <span className="mt-3 font-display text-xl font-bold text-slate-900">
                      {option.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: KAKI 2 VS KAKI 4 */}
      {mode === 'legs' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="max-w-xl mx-auto text-center">
            <div className="bg-sky-50/60 border border-sky-100 rounded-3xl py-8 px-6 mb-8 flex flex-col items-center">
              <AnimalSvg
                animalId={legsTarget.id}
                className="w-44 h-44 sm:w-52 sm:h-52"
                animateMode={legsFeedback === 'correct' ? 'hop' : 'idle'}
              />
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {legsTarget.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Amati gambar kaki {legsTarget.name}. Ada berapa kakinya?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <button
                type="button"
                onClick={() => handleLegsAnswer(2)}
                className={`rounded-2xl p-6 border text-center transition-all active:scale-95 min-h-[116px] flex flex-col items-center justify-center gap-2 ${
                  legsFeedback === 'correct' && legsTarget.legs === 2
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/50'
                }`}
              >
                <span className="font-display text-4xl font-extrabold text-sky-700 tabular-nums">2</span>
                <span className="font-display text-lg font-bold text-slate-900">Berkaki Dua</span>
                {legsFeedback === 'correct' && legsTarget.legs === 2 && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                    <Check className="w-4 h-4" /> Tepat!
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleLegsAnswer(4)}
                className={`rounded-2xl p-6 border text-center transition-all active:scale-95 min-h-[116px] flex flex-col items-center justify-center gap-2 ${
                  legsFeedback === 'correct' && legsTarget.legs === 4
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/50'
                }`}
              >
                <span className="font-display text-4xl font-extrabold text-amber-600 tabular-nums">4</span>
                <span className="font-display text-lg font-bold text-slate-900">Berkaki Empat</span>
                {legsFeedback === 'correct' && legsTarget.legs === 4 && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                    <Check className="w-4 h-4" /> Tepat!
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setupNewLegsRound(true)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              <HelpCircle className="w-4 h-4" />
              Ganti Hewan Lain
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
