import { create } from 'zustand';
import { defaultSettings, type Settings } from '@/types';

interface SettingsState extends Settings {
  load: () => Promise<void>;
  update: (patch: Partial<Settings>) => Promise<void>;
  markOnboardingComplete: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>(() => ({
  ...defaultSettings,

  load: async () => {},
  update: async () => {},
  markOnboardingComplete: async () => {},
}));
