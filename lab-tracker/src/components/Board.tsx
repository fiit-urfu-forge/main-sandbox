import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useMemo } from 'react';
import type { Task, TaskStatus } from '../types';
import { STATUSES } from '../types';
import { Column } from './Column';

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
}

export function Board({ tasks, onDelete, onMove }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    }),
  );

  const grouped = useMemo(() => {
    const sorted = [...tasks].sort((a, b) => b.createdAt - a.createdAt);
    const result: Record<TaskStatus, Task[]> = {
      todo: [],
      in_progress: [],
      done: [],
    };
    for (const t of sorted) result[t.status].push(t);
    return result;
  }, [tasks]);

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over) return;
    const targetStatus = over.id as TaskStatus;
    if (!STATUSES.includes(targetStatus)) return;
    onMove(String(active.id), targetStatus);
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pb-8 flex flex-col md:flex-row gap-4 md:gap-5">
        {STATUSES.map((s) => (
          <Column
            key={s}
            status={s}
            tasks={grouped[s]}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DndContext>
  );
}
