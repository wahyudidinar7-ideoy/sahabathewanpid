import { useState, useEffect, useCallback } from 'react';
import {
  Star,
  Volume2,
  Palette,
  Hash,
  Heart,
  PawPrint,
  ArrowRight,
  Play,
} from 'lucide-react';
import {
  ANIMALS,
  PRAISE_MESSAGES,
  type EmotionChoice,
} from './data/curriculumData';
import { soundEngine } from './utils/soundEngine';
import {
  loadProgress,
  saveProgress,
  resetProgressStorage,
  type GameProgress,
} from './utils/storage';
import { AnimalSvg } from './components/AnimalSvg';
import { NarratorBar } from './components/NarratorBar';
import { StarRewardModal } from './components/StarRewardModal';
import { AnimalGame } from './components/games/AnimalGame';
import { NumberGame } from './components/games/NumberGame';
import { ColorGame } from './components/games/ColorGame';
import { FeedGame } from './components/games/FeedGame';
import { StarAlbumView } from './components/StarAlbumView';

type ActiveSection = 'home' | 'animals' | 'numbers' | 'colors' | 'feed' | 'album';

export default function App() {
  const [section, setSection] = useState<ActiveSection>('home');
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [narratorText, setNarratorText] = useState<string>(
    'Selamat datang di Sahabat Hewan! Ayo pilih permainan hewan darat, angka, warna, atau memberi makan!'
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [starModal, setStarModal] = useState<{
    open: boolean;
    message: string;
    onAfterContinue?: () => void;
  }>({
    open: false,
    message: '',
  });
  const [heroAnimalIndex, setHeroAnimalIndex] = useState(3); // Kelinci default

  useEffect(() => {
    const unsubscribe = soundEngine.onNarratorChange(setIsSpeaking);
    return unsubscribe;
  }, []);

  const handleNarrate = useCallback((text: string) => {
    setNarratorText(text);
    soundEngine.speak(text);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.speak(narratorText);
    }
  };

  const handleRepeatNarrator = () => {
    if (muted) {
      setMuted(false);
      soundEngine.setMuted(false);
    }
    soundEngine.speak(narratorText);
  };

  const handleEarnStar = useCallback(
    (
      reason: string,
      source: 'animals' | 'numbers' | 'colors' | 'feed',
      onAfterContinue?: () => void
    ) => {
      soundEngine.playStarFanfare();
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      const fullMessage = `${reason}`;

      setProgress((prev) => {
        const next: GameProgress = {
          ...prev,
          stars: prev.stars + 1,
          animalsCompleted: source === 'animals' ? prev.animalsCompleted + 1 : prev.animalsCompleted,
          numbersCompleted: source === 'numbers' ? prev.numbersCompleted + 1 : prev.numbersCompleted,
          colorsCompleted: source === 'colors' ? prev.colorsCompleted + 1 : prev.colorsCompleted,
          feedCompleted: source === 'feed' ? prev.feedCompleted + 1 : prev.feedCompleted,
        };
        saveProgress(next);
        return next;
      });

      setNarratorText(`${praise} ${fullMessage}`);
      soundEngine.speak(`${praise} ${fullMessage}`);
      setStarModal({ open: true, message: fullMessage, onAfterContinue });
    },
    []
  );

  const handleSelectSection = (nextSection: ActiveSection) => {
    soundEngine.playTap(1);
    setSection(nextSection);
    if (nextSection === 'home') {
      handleNarrate('Ayo pilih permainan yang ingin kamu mainkan hari ini!');
    } else if (nextSection === 'album') {
      handleNarrate('Ini dia Album Bintang dan stiker sahabat hewanmu! Kamu hebat!');
    }
  };

  const handleSelectEmotion = (emotion: EmotionChoice) => {
    soundEngine.playTap(2);
    setProgress((prev) => {
      const next = { ...prev, lastEmotion: emotion.id };
      saveProgress(next);
      return next;
    });
    handleNarrate(emotion.message);
  };

  const handleResetProgress = () => {
    soundEngine.playTap(0);
    const reset = resetProgressStorage();
    setProgress(reset);
    handleNarrate('Bintang sudah diatur ulang. Ayo mulai petualangan baru bersama sahabat hewan!');
  };

  const heroAnimal = ANIMALS[heroAnimalIndex];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleSelectSection('home')}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            Sahabat Hewan
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
            {(
              [
                { id: 'home', label: 'Beranda' },
                { id: 'animals', label: 'Hewan' },
                { id: 'numbers', label: 'Angka' },
                { id: 'colors', label: 'Warna' },
                { id: 'feed', label: 'Makan' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  section === item.id
                    ? 'text-sky-700 border-sky-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => handleSelectSection('album')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Star className="w-4 h-4 fill-slate-900" />
            <span className="tabular-nums">Bintang: {progress.stars}</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Nav Row (below header on small screens) */}
      <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center justify-between gap-1 overflow-x-auto">
        {(
          [
            { id: 'home', label: 'Beranda' },
            { id: 'animals', label: 'Hewan' },
            { id: 'numbers', label: 'Angka' },
            { id: 'colors', label: 'Warna' },
            { id: 'feed', label: 'Makan' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectSection(item.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              section === item.id
                ? 'bg-sky-600 text-white'
                : 'text-slate-700 bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Friendly Narrator Bar */}
        <NarratorBar
          message={narratorText}
          isSpeaking={isSpeaking}
          muted={muted}
          onToggleMute={handleToggleMute}
          onRepeat={handleRepeatNarrator}
        />

        {/* HOME HUB */}
        {section === 'home' && (
          <div className="space-y-8">
            {/* Hero Welcome Stage */}
            <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-sm font-semibold text-emerald-700">
                  TK PGRI Putra Harapan · Kelompok TK B (Usia 5–6 Tahun)
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                  Ayo Bermain Bersama Sahabat Hewan di Daratan
                </h1>
                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                  Belajar mengenal suara hewan darat, membilang angka 1 sampai 10, mewarnai kandang, dan menyayangi makhluk ciptaan Tuhan sambil mengumpulkan bintang.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelectSection('animals')}
                    className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base transition-transform active:scale-95 min-h-[52px]"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Mulai Bermain
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (heroAnimalIndex + 1) % ANIMALS.length;
                      setHeroAnimalIndex(nextIdx);
                      const nextAnimal = ANIMALS[nextIdx];
                      soundEngine.playAnimalSound(nextAnimal.id);
                      window.setTimeout(() => {
                        handleNarrate(nextAnimal.narratorIntro);
                      }, 550);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-base transition-colors min-h-[52px]"
                  >
                    <Volume2 className="w-5 h-5" />
                    Sapa Hewan Lain
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-emerald-50/75 border border-emerald-100 rounded-3xl p-6 flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playAnimalSound(heroAnimal.id);
                    window.setTimeout(() => {
                      handleNarrate(heroAnimal.narratorIntro);
                    }, 550);
                  }}
                  className="focus:outline-none group"
                  aria-label={`Dengar suara ${heroAnimal.name}`}
                >
                  <AnimalSvg
                    animalId={heroAnimal.id}
                    className="w-48 h-48 sm:w-52 sm:h-52 transition-transform group-hover:scale-105"
                    animateMode="idle"
                  />
                </button>
                <p className="font-display text-2xl font-bold text-slate-900 mt-2">
                  {heroAnimal.name}
                </p>
                <p className="text-sm text-emerald-800 font-medium mt-0.5">
                  Ketuk gambar untuk dengar suara "{heroAnimal.soundText}"
                </p>
              </div>
            </section>

            {/* 4 Educational Game Cards */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Pilih Permainan Edukasi
                </h2>
                <span className="text-sm text-slate-500 font-medium">
                  4 Aktivitas Seru · Suara & Animasi
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Card 1: Animals */}
                <button
                  type="button"
                  onClick={() => handleSelectSection('animals')}
                  className="bg-white border border-slate-200 hover:border-emerald-400 rounded-3xl p-6 text-left flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-xs min-h-[224px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                      <PawPrint className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Kenal & Tebak Hewan
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Dengarkan suara hewan darat, tebak siluet, dan kelompokkan kaki 2 atau 4.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                    Mainkan
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Card 2: Numbers */}
                <button
                  type="button"
                  onClick={() => handleSelectSection('numbers')}
                  className="bg-white border border-slate-200 hover:border-sky-400 rounded-3xl p-6 text-left flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-xs min-h-[224px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
                      <Hash className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Hitung Angka 1–10
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Ketuk hewan untuk membilang 1 sampai 10 dengan suara dan siapkan makanan.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700">
                    Mainkan
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Card 3: Colors */}
                <button
                  type="button"
                  onClick={() => handleSelectSection('colors')}
                  className="bg-white border border-slate-200 hover:border-amber-400 rounded-3xl p-6 text-left flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-xs min-h-[224px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                      <Palette className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Warna & Kandang
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Kenali 8 warna ceria dan warnai atap, dinding, pintu, serta pagar kandang.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700">
                    Mainkan
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Card 4: Feed */}
                <button
                  type="button"
                  onClick={() => handleSelectSection('feed')}
                  className="bg-white border border-slate-200 hover:border-rose-400 rounded-3xl p-6 text-left flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-xs min-h-[224px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Beri Aku Makan
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Kenali herbivora, karnivora, omnivora dan praktikkan cara merawat hewan.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-rose-700">
                    Mainkan
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              </div>
            </section>
          </div>
        )}

        {section === 'animals' && (
          <AnimalGame
            onNarrate={handleNarrate}
            onEarnStar={(reason, next) => handleEarnStar(reason, 'animals', next)}
          />
        )}

        {section === 'numbers' && (
          <NumberGame
            onNarrate={handleNarrate}
            onEarnStar={(reason, next) => handleEarnStar(reason, 'numbers', next)}
          />
        )}

        {section === 'colors' && (
          <ColorGame
            onNarrate={handleNarrate}
            onEarnStar={(reason, next) => handleEarnStar(reason, 'colors', next)}
          />
        )}

        {section === 'feed' && (
          <FeedGame
            onNarrate={handleNarrate}
            onEarnStar={(reason, next) => handleEarnStar(reason, 'feed', next)}
          />
        )}

        {section === 'album' && (
          <StarAlbumView
            progress={progress}
            onSelectEmotion={handleSelectEmotion}
            onResetProgress={handleResetProgress}
            onNarrate={handleNarrate}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Sahabat Hewan · Media Pembelajaran Interaktif PAUD / TK B</span>
          <span>Topik: Binatang Darat · Warna · Angka 1–10</span>
        </div>
      </footer>

      {/* Star Reward Celebration Modal */}
      <StarRewardModal
        open={starModal.open}
        message={starModal.message}
        totalStars={progress.stars}
        onContinue={() => {
          soundEngine.playTap(1);
          const nextCb = starModal.onAfterContinue;
          setStarModal({ open: false, message: '' });
          nextCb?.();
        }}
      />
    </div>
  );
}
