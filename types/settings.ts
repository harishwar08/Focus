export type ThemeId = 'midnight_gold' | 'forest_green' | 'track_day';

export interface Settings {
  defaultFocusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  themeId: ThemeId;
  onboardingCompleted: boolean;
}

export const defaultSettings: Settings = {
  defaultFocusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  hapticsEnabled: true,
  soundEnabled: true,
  themeId: 'midnight_gold',
  onboardingCompleted: false,
};
