import { create } from 'zustand';
import { emptyStatsCache, type StatsCache } from '@/types';

interface StatsState extends StatsCache {
  load: () => Promise<void>;
  recompute: () => Promise<void>;
}

export const useStatsStore = create<StatsState>(() => ({
  ...emptyStatsCache,

  load: async () => {},
  recompute: async () => {},
}));
