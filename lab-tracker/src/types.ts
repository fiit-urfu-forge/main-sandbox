export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  status: TaskStatus;
  createdAt: number;
}

export const STATUSES: TaskStatus[] = ['todo', 'in_progress', 'done'];

export const STATUS_META: Record<
  TaskStatus,
  { label: string; headerClass: string }
> = {
  todo: {
    label: 'Не начато',
    headerClass: 'text-slate-300',
  },
  in_progress: {
    label: 'В работе',
    headerClass: 'text-purple-400',
  },
  done: {
    label: 'Сдано',
    headerClass: 'text-green-400',
  },
};
