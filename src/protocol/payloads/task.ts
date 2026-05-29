export type TaskStatus =
  | 'pending'
  | 'queued'
  | 'in_progress'
  | 'blocked'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type TaskType = 'task' | 'subtask' | 'workflow' | 'message' | 'step';

export type Priority = 'critical' | 'high' | 'medium' | 'low';

export interface TaskCreatedPayload {
  task_id: string;
  title: string;
  type: TaskType;
  status: TaskStatus;
  priority?: Priority;
  assignee?: string;
  description?: string;
  labels?: string[];
  parent_id?: string;
  dependency_ids?: string[];
}

export interface TaskStatusChangedPayload {
  task_id: string;
  prev_status: TaskStatus;
  new_status: TaskStatus;
  assignee?: string;
}

export interface TaskAssignedPayload {
  task_id: string;
  prev_assignee?: string;
  new_assignee: string;
}

export interface TaskUpdatedPayload {
  task_id: string;
  changes: Record<string, { from: unknown; to: unknown }>;
}
