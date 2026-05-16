export interface DailyMinutes {
  date: string;
  minutes: number;
}

export interface StatsCache {
  totalMinutesFocused: number;
  currentStreakDays: number;
  longestStreakDays: number;
  totalSessionsCompleted: number;
  lastSessionDate: string | null;
  dailyMinutes: DailyMinutes[];
  unlockedAchievementIds: string[];
}

export const emptyStatsCache: StatsCache = {
  totalMinutesFocused: 0,
  currentStreakDays: 0,
  longestStreakDays: 0,
  totalSessionsCompleted: 0,
  lastSessionDate: null,
  dailyMinutes: [],
  unlockedAchievementIds: [],
};

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockCondition: (stats: StatsCache) => boolean;
}
