import React, { useState, useEffect, useCallback } from 'react';
import { Palette, Check } from 'lucide-react';
import { EDU_COLORS, ANIMALS, type ColorItem } from '../../data/curriculumData';
import { KandangSvg } from '../FoodAndObjectsSvg';
import { AnimalSvg } from '../AnimalSvg';
import { soundEngine } from '../../utils/soundEngine';

interface ColorGameProps {
  onNarrate: (text: string) => void;
  onEarnStar: (reason: string, onAfterContinue?: () => void) => void;
}

type ColorMode = 'paintKandang' | 'matchColor';
type KandangPart = 'roof' | 'wall' | 'door' | 'fence';

const PART_LABELS: Record<KandangPart, string> = {
  roof: 'Atap',
  wall: 'Dinding',
  door: 'Pintu',
  fence: 'Pagar',
};

interface Mission {
  part: KandangPart;
  color: ColorItem;
  animalId: (typeof ANIMALS)[number]['id'];
  animalName: string;
}

function createMission(): Mission {
  const parts: KandangPart[] = ['roof', 'wall', 'door', 'fence'];
  const part = parts[Math.floor(Math.random() * parts.length)];
  const color = EDU_COLORS[Math.floor(Math.random() * EDU_COLORS.length)];
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return { part, color, animalId: animal.id, animalName: animal.name };
}

export const ColorGame: React.FC<ColorGameProps> = ({ onNarrate, onEarnStar }) => {
  const [mode, setMode] = useState<ColorMode>('paintKandang');

  // Paint Kandang state
  const [activePart, setActivePart] = useState<KandangPart>('roof');
  const [colors, setColors] = useState<Record<KandangPart, string>>({
    roof: '#F87171',
    wall: '#FEF3C7',
    door: '#B45309',
    fence: '#D6D3D1',
  });
  const [mission, setMission] = useState<Mission>(() => createMission());
  const [missionDone, setMissionDone] = useState(false);

  // Match Color Quiz state
  const [quizColor, setQuizColor] = useState<ColorItem>(EDU_COLORS[0]);
  const [quizChoices, setQuizChoices] = useState<ColorItem[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  const setupMission = useCallback((speakNow = true) => {
    const next = createMission();
    setMission(next);
    setActivePart(next.part);
    setMissionDone(false);
    if (speakNow) {
      onNarrate(
        `Ayo bantu ${next.animalName} mewarnai ${PART_LABELS[next.part]} kandangnya dengan warna ${next.color.name}!`
      );
    }
  }, [onNarrate]);

  const setupColorQuiz = useCallback((speakNow = true) => {
    const target = EDU_COLORS[Math.floor(Math.random() * EDU_COLORS.length)];
    const others = EDU_COLORS.filter((c) => c.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const choices = [target, ...others].sort(() => Math.random() - 0.5);
    setQuizColor(target);
    setQuizChoices(choices);
    setQuizDone(false);
    if (speakNow) {
      onNarrate(`Sentuh warna ${target.name}! Petunjuk: ${target.exampleText}`);
    }
  }, [onNarrate]);

  useEffect(() => {
    if (mode === 'paintKandang') {
      setupMission(true);
    } else {
      setupColorQuiz(true);
    }
  }, [mode, setupMission, setupColorQuiz]);

  const handleApplyColor = (color: ColorItem) => {
    soundEngine.playTap(2);
    setColors((prev) => ({
      ...prev,
      [activePart]: color.hex,
    }));

    if (!missionDone && activePart === mission.part && color.id === mission.color.id) {
      setMissionDone(true);
      soundEngine.playAnimalSound(mission.animalId);
      onEarnStar(
        `Bagus sekali! ${PART_LABELS[mission.part]} kandang ${mission.animalName} sudah berwarna ${color.name}.`,
        () => setupMission(true)
      );
    } else {
      onNarrate(`Warna ${color.name}! ${color.exampleText}`);
    }
  };

  const handlePickQuizColor = (choice: ColorItem) => {
    if (quizDone) return;
    if (choice.id === quizColor.id) {
      setQuizDone(true);
      onEarnStar(
        `Pintar! Kamu mengenal warna ${choice.name} dengan tepat.`,
        () => setupColorQuiz(true)
      );
    } else {
      soundEngine.playGentleTryAgain();
      onNarrate(`Itu warna ${choice.name}. Yuk cari warna ${quizColor.name}! ${quizColor.exampleText}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Main Warna & Warnai Kandang
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Mengenal 8 warna ceria sambil merancang kandang sahabat hewan
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-200/75 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('paintKandang')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'paintKandang'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Warnai Kandang
          </button>
          <button
            type="button"
            onClick={() => setMode('matchColor')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
              mode === 'matchColor'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Tebak Warna
          </button>
        </div>
      </div>

      {mode === 'paintKandang' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Kandang Canvas */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center shadow-xs">
            <div className="w-full flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <AnimalSvg animalId={mission.animalId} className="w-14 h-14" animateMode={missionDone ? 'hop' : 'none'} />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Misi Warna</p>
                  <p className="font-display text-base sm:text-lg font-bold text-slate-900">
                    Warnai {PART_LABELS[mission.part]} dengan {mission.color.name}
                  </p>
                </div>
              </div>
              <span
                className="w-8 h-8 rounded-lg border border-slate-300 shrink-0"
                style={{ backgroundColor: mission.color.hex }}
                aria-label={`Contoh warna ${mission.color.name}`}
              />
            </div>

            <KandangSvg
              roofColor={colors.roof}
              wallColor={colors.wall}
              doorColor={colors.door}
              fenceColor={colors.fence}
              activePart={activePart}
              onPartClick={(part) => {
                setActivePart(part);
                soundEngine.playTap(0);
                onNarrate(`Bagian ${PART_LABELS[part]} dipilih. Sekarang pilih warnanya ya!`);
              }}
            />

            {/* Part Selector */}
            <div className="w-full mt-5">
              <p className="text-xs font-semibold text-slate-500 mb-2 text-center">
                1. Pilih Bagian Kandang yang Ingin Diwarnai:
              </p>
              <div className="grid grid-cols-4 gap-2">
                {(['roof', 'wall', 'door', 'fence'] as KandangPart[]).map((part) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() => {
                      setActivePart(part);
                      soundEngine.playTap(0);
                    }}
                    className={`py-2.5 px-2 rounded-xl text-sm font-semibold border transition-colors min-h-[44px] ${
                      activePart === part
                        ? 'bg-sky-600 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {PART_LABELS[part]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 8 Color Palette */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-5 h-5 text-sky-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Ketuk Warna Cat untuk {PART_LABELS[activePart]}
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {EDU_COLORS.map((color) => {
                const isMissionTarget = activePart === mission.part && color.id === mission.color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleApplyColor(color)}
                    className={`rounded-2xl p-4 border text-center transition-transform active:scale-95 min-h-[112px] flex flex-col items-center justify-center gap-2.5 ${
                      colors[activePart] === color.hex
                        ? 'border-slate-900 ring-2 ring-slate-200 bg-slate-50'
                        : 'border-slate-200 bg-white hover:border-slate-400'
                    }`}
                  >
                    <span
                      className="w-12 h-12 rounded-xl border border-black/15 shadow-xs"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="font-display text-base font-bold text-slate-900">
                      {color.name}
                    </span>
                    {missionDone && isMissionTarget && (
                      <Check className="w-4 h-4 text-emerald-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mode === 'matchColor' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-sm font-semibold text-slate-500">Tebak Warna Ceria</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Mana Warna {quizColor.name}?
            </h2>
            <p className="text-base text-slate-600 mt-2 mb-8">
              Petunjuk: {quizColor.exampleText}
            </p>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {quizChoices.map((choice) => {
                const isCorrect = quizDone && choice.id === quizColor.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handlePickQuizColor(choice)}
                    className={`rounded-3xl p-6 border transition-all active:scale-95 min-h-[152px] flex flex-col items-center justify-center gap-3 ${
                      isCorrect
                        ? 'ring-4 ring-emerald-300 border-emerald-600'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                    style={{ backgroundColor: choice.lightBg }}
                  >
                    <span
                      className="w-20 h-20 rounded-2xl border border-black/15 shadow-xs flex items-center justify-center"
                      style={{ backgroundColor: choice.hex }}
                    >
                      {isCorrect && <Check className={`w-10 h-10 ${choice.textDark ? 'text-slate-900' : 'text-white'}`} />}
                    </span>
                    <span className="font-display text-xl font-bold text-slate-900">
                      {choice.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
