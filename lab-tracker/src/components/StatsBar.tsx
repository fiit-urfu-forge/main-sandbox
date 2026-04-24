import { useMemo } from 'react';
import { Flame } from 'lucide-react';
import type { Task } from '../types';
import { computeUrgency } from '../hooks/useUrgency';

interface Props {
  tasks: Task[];
}

export function StatsBar({ tasks }: Props) {
  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === 'done').length;
    const urgent = tasks.filter((t) => {
      if (t.status === 'done') return false;
      return computeUrgency(t.deadline, t.status).daysLeft < 3;
    }).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, urgent, percent };
  }, [tasks]);

  return (
    <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="text-slate-200 font-medium">
          {stats.total === 0
            ? 'Нет задач'
            : `Сдано ${stats.done} из ${stats.total}`}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Flame className="w-4 h-4 text-red-400" />
          Срочных: <span className="font-semibold text-red-400">{stats.urgent}</span>
        </div>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-purple-500 transition-[width] duration-500 ease-out"
          style={{ width: `${stats.percent}%` }}
        />
      </div>
    </section>
  );
}
