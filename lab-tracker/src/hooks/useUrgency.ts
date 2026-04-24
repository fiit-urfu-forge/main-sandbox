import type { TaskStatus } from '../types';

export interface Urgency {
  daysLeft: number;
  color: string;
  label: string;
}

export function computeUrgency(deadline: string, status: TaskStatus): Urgency {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const dl = new Date(deadline);
  dl.setHours(0, 0, 0, 0);

  const daysLeft = Math.ceil(
    (dl.getTime() - startOfToday.getTime()) / 86400000,
  );

  if (status === 'done') {
    return { daysLeft, color: '#64748b', label: 'done' };
  }
  if (daysLeft < 3) return { daysLeft, color: '#ef4444', label: 'urgent' };
  if (daysLeft <= 7) return { daysLeft, color: '#eab308', label: 'soon' };
  return { daysLeft, color: '#22c55e', label: 'ok' };
}
