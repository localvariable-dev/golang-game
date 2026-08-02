export type RankTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface CheckResult {
  label: string;
  ok: boolean;
}

export interface Exercise {
  id: s