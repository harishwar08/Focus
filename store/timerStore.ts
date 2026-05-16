import { create } from 'zustand';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

interface TimerState {
  status: TimerStatus;
  durationSeconds: number;
  remainingSeconds: number;
  currentTaskId: string | null;

  start: (taskId: string | null, durationSeconds: number) => void;
  pause: () => void;
  resume: () => void;
  tick: () => void;
  reset: () => void;
  complete: () => void;
}

export const useTimerStore = create<TimerState>(() => ({
  status: 'idle',
  durationSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  currentTaskId: null,

  start: () => {},
  pause: () => {},
  resume: () => {},
  tick: () => {},
  reset: () => {},
  complete: () => {},
}));
