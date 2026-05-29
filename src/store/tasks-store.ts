import { create } from 'zustand';
import type { TaskStatus, TaskType, Priority, AnyEvent } from '../protocol';

export interface TaskSnapshot {
  task_id: string;
  title: string;
  status: TaskStatus;
  type: TaskType;
  priority: Priority;
  assignee: string | null;
  description: string | null;
  labels: string[];
  parent_id: string | null;
  dependency_ids: string[];
  created_at: string;
  updated_at: string;
}

export const VISIBLE_STATUSES: TaskStatus[] = [
  'pending',
  'queued',
  'in_progress',
  'blocked',
  'completed',
  'failed',
  'cancelled',
];

interface GroupedTasks {
  pending: TaskSnapshot[];
  queued: TaskSnapshot[];
  in_progress: TaskSnapshot[];
  blocked: TaskSnapshot[];
  completed: TaskSnapshot[];
  failed: TaskSnapshot[];
  cancelled: TaskSnapshot[];
}

function groupByStatus(tasks: Record<string, TaskSnapshot>): GroupedTasks {
  const grouped: GroupedTasks = {
    pending: [],
    queued: [],
    in_progress: [],
    blocked: [],
    completed: [],
    failed: [],
    cancelled: [],
  };
  for (const task of Object.values(tasks)) {
    grouped[task.status]?.push(task);
  }
  return grouped;
}

interface TasksState {
  tasks: Record<string, TaskSnapshot>;
  tasksByStatus: GroupedTasks;
  selectedTaskId: string | null;
  dispatch: (event: AnyEvent) => void;
  selectTask: (id: string | null) => void;
}

export const useTasksStore = create<TasksState>((set) => ({
  tasks: {},
  tasksByStatus: groupByStatus({}),
  selectedTaskId: null,

  selectTask: (id) => set({ selectedTaskId: id }),

  dispatch: (event) => {
    set((state) => {
      const tasks = { ...state.tasks };

      switch (event.type) {
        case 'task.created': {
          const p = event.payload;
          tasks[p.task_id] = {
            task_id: p.task_id,
            title: p.title,
            status: p.status,
            type: p.type,
            priority: p.priority ?? 'medium',
            assignee: p.assignee ?? null,
            description: p.description ?? null,
            labels: p.labels ?? [],
            parent_id: p.parent_id ?? null,
            dependency_ids: p.dependency_ids ?? [],
            created_at: event.ts,
            updated_at: event.ts,
          };
          break;
        }
        case 'task.status_changed': {
          const p = event.payload;
          const existing = tasks[p.task_id];
          if (existing) {
            tasks[p.task_id] = {
              ...existing,
              status: p.new_status,
              assignee: p.assignee ?? existing.assignee,
              updated_at: event.ts,
            };
          }
          break;
        }
        case 'task.assigned': {
          const p = event.payload;
          const existing = tasks[p.task_id];
          if (existing) {
            tasks[p.task_id] = {
              ...existing,
              assignee: p.new_assignee,
              updated_at: event.ts,
            };
          }
          break;
        }
        case 'task.updated': {
          const p = event.payload;
          const existing = tasks[p.task_id];
          if (existing) {
            const updated = { ...existing, updated_at: event.ts };
            for (const [field, change] of Object.entries(p.changes)) {
              if (field in updated) {
                (updated as Record<string, unknown>)[field] = change.to;
              }
            }
            tasks[p.task_id] = updated;
          }
          break;
        }
        default:
          return state;
      }

      return { tasks, tasksByStatus: groupByStatus(tasks) };
    });
  },
}));
