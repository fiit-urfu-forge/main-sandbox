import { useDroppable } from '@dnd-kit/core';
import type { Task, TaskStatus } from '../types';
import { STATUS_META } from '../types';
import { TaskCard } from './TaskCard';

interface Props {
  status: TaskStatus;
  tasks: Task[];
  onDelete: (id: string) => void;
}

export function Column({ status, tasks, onDelete }: Props) {
  const { isOver, setNodeRef } = useDroppable({ id: status });
  const meta = STATUS_META[status];

  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2
          className={`text-[16px] font-semibold uppercase tracking-wide ${meta.headerClass}`}
        >
          {meta.label}
        </h2>
        <span className="text-xs font-semibold text-slate-400 bg-slate-800 border border-slate-700 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      <div
        ref={setNodeRef}
        className={`flex-1 rounded-xl p-3 space-y-3 bg-slate-800/40 border transition-colors overflow-y-auto ${
          isOver ? 'border-purple-500/60 bg-slate-800/70' : 'border-slate-700/50'
        }`}
        style={{ maxHeight: 'calc(100vh - 240px)', minHeight: 200 }}
      >
        {tasks.length === 0 && (
          <div className="text-center text-slate-500 text-sm py-6 border border-dashed border-slate-700 rounded-lg">
            Перетащите сюда
          </div>
        )}
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
