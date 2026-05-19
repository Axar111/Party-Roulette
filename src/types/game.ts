export type Category = 'classic' | 'funny' | 'party' | 'deep' | 'extreme' | 'adult' | 'daily';

export interface Question {
  id: string;
  question: string;
  optionA: {
    text: string;
    percentage: number;
  };
  optionB: {
    text: string;
    percentage: number;
  };
  category: Category;
}

export interface UserStats {
  questionsAnswered: number;
  lastPlayed: string;
  favorites: string[]; // Question IDs
}

export interface GameSettings {
  darkMode: boolean;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  language: 'en' | 'es' | 'fr';
}
