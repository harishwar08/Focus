export interface Session {
  id: string;
  taskId: string | null;
  taskNameSnapshot: string;
  plannedDurationMinutes: number;
  actualDurationMinutes: number;
  startedAt: string;
  completedAt: string | null;
  wasCompleted: boolean;
}
