export type TaskStatus = 'pending' | 'active' | 'done';

export type FocusDurationMinutes = 15 | 25 | 30 | 50 | 90;

export interface Task {
  id: string;
  name: string;
  durationMinutes: FocusDurationMinutes;
  priority: boolean;
  categoryColor: string;
  status: TaskStatus;
  createdAt: string;
  completedAt: string | null;
  sessionsCompleted: number;
}
