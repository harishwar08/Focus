import { create } from 'zustand';
import type { FocusDurationMinutes, Task } from '@/types';

interface TasksState {
  tasks: Task[];

  load: () => Promise<void>;
  add: (input: { name: string; durationMinutes: FocusDurationMinutes; priority: boolean; categoryColor: string }) => Promise<void>;
  update: (id: string, patch: Partial<Task>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
}

export const useTasksStore = create<TasksState>(() => ({
  tasks: [],

  load: async () => {},
  add: async () => {},
  update: async () => {},
  remove: async () => {},
  toggleComplete: async () => {},
}));
