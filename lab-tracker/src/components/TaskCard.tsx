import { useDraggable } from '@dnd-kit/core';
import { Calendar, Trash2 } from 'lucide-react';
import type { Task } from '../types';
import { computeUrgency } from '../hooks/useUrgency';

interface Props {
  task: Task;
  onDelete: (id: string) => void;
}

function formatDeadline(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function TaskCard({ task, onDelete }: Props) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id });

  const urgency = computeUrgency(task.deadline, task.status);

  const style: React.CSSProperties = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.5 : 1,
    borderLeftColor: urgency.color,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="card-enter group relative bg-slate-800 border border-slate-700 border-l-4 rounded-lg p-3 pr-9 shadow-md shadow-black/30 hover:shadow-lg hover:shadow-black/40 hover:scale-[1.02] transition-all duration-150 cursor-grab active:cursor-grabbing select-none"
      title={task.title}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-2 right-2 p-1 rounded text-slate-500 hover:text-red-400 hover:bg-slate-700/60 transition-colors opacity-0 group-hover:opacity-100"
        aria-label="Удалить задачу"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <div className="text-[15px] font-medium text-slate-100 leading-snug truncate">
        {task.title}
      </div>

      <div className="mt-2 flex items-center gap-2 flex-wrap text-[13px]">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-700/60 text-slate-300 border border-slate-600/60">
          {task.subject}
        </span>
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Calendar className="w-3.5 h-3.5" />
          {formatDeadline(task.deadline)}
        </span>
      </div>
    </div>
  );
}
