export interface GameProgress {
  stars: number;
  animalsCompleted: number;
  numbersCompleted: number;
  colorsCompleted: number;
  feedCompleted: number;
  lastEmotion?: 'senang' | 'bangga' | 'ingin-tahu';
}

const STORAGE_KEY = 'sahabat_hewan_tk_progress_v1';

const DEFAULT_PROGRESS: GameProgress = {
  stars: 0,
  animalsCompleted: 0,
  numbersCompleted: 0,
  colorsCompleted: 0,
  feedCompleted: 0,
};

export function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      animalsCompleted: typeof parsed.animalsCompleted === 'number' ? parsed.animalsCompleted : 0,
      numbersCompleted: typeof parsed.numbersCompleted === 'number' ? parsed.numbersCompleted : 0,
      colorsCompleted: typeof parsed.colorsCompleted === 'number' ? parsed.colorsCompleted : 0,
      feedCompleted: typeof parsed.feedCompleted === 'number' ? parsed.feedCompleted : 0,
      lastEmotion: parsed.lastEmotion,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GameProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgressStorage(): GameProgress {
  saveProgress(DEFAULT_PROGRESS);
  return { ...DEFAULT_PROGRESS };
}
