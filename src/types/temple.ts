export type RitualStep = 'gate' | 'incense' | 'wish' | 'draw';

export type IncenseIntentId = 'wealth' | 'peace' | 'career' | 'harmony';

export interface IncenseOption {
  id: IncenseIntentId;
  name: string;
  sticks: number;
  subtitle: string;
  blessing: string;
}

export type WishCategoryId =
  | 'zhengcai'
  | 'piancai'
  | 'shiye'
  | 'pingan'
  | 'yinyuan'
  | 'xueye';

export interface WishCategory {
  id: WishCategoryId;
  label: string;
  presets: string[];
}

export type FortuneGrade = '上上签' | '大吉签' | '上吉签' | '中吉签' | '中平签';

export interface FortuneLot {
  id: number;
  numeral: string;
  grade: FortuneGrade;
  title: string;
  poem: [string, string, string, string];
  meaning: string;
  wealth: string;
  career: string;
  love: string;
  health: string;
  advice: string;
  luckyDirection: string;
  luckyColor: string;
}

export type JiaobeiOutcome = 'sheng' | 'xiao' | 'yin';

export interface SavedFortuneRecord {
  id: string;
  timestamp: number;
  incenseName: string;
  wishCategoryLabel: string;
  wishText: string;
  lot: FortuneLot;
}
