export type SleepFactor = 'stress' | 'noise' | 'caffeine' | 'exercise' | 'alcohol' | 'screen_time';

export interface SleepEntry {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  bedtime: string; // ISO datetime string
  wakeTime: string; // ISO datetime string
  quality: number; // 1-5 scale
  notes: string;
  factors: SleepFactor[];
}

export interface SleepStats {
  date: string;
  hoursSlept: number;
  quality: number;
}

export interface EducationalModule {
  id: string;
  title: string;
  description: string;
  content: string;
  relevantForPoorSleep: boolean;
}
