import { useCallback, useEffect, useRef, useState } from 'react';
import type { Task, TaskStatus } from '../types';
import { buildSeeds } from '../seeds';

const STORAGE_KEY = 'lab-tracker:tasks:v1';

function loadFromStorage(): { tasks: Task[]; storageOk: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeds = buildSeeds();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
      return { tasks: seeds, storageOk: true };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('not an array');
    return { tasks: parsed as Task[], storageOk: true };
  } catch (err) {
    console.error('[lab-tracker] localStorage unavailable or corrupted:', err);
    return { tasks: buildSeeds(), storageOk: false };
  }
}

export function useTasks() {
  const [state, setState] = useState(() => loadFromStorage());
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!state.storageOk) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    } catch (err) {
      console.error('[lab-tracker] localStorage write failed:', err);
      setState((s) => ({ ...s, storageOk: false }));
    }
  }, [state.tasks, state.storageOk]);

  const addTask = useCallback(
    (data: { title: string; subject: string; deadline: string }) => {
      const task: Task = {
        id: crypto.randomUUID(),
        title: data.title,
        subject: data.subject,
        deadline: data.deadline,
        status: 'todo',
        createdAt: Date.now(),
      };
      setState((s) => ({ ...s, tasks: [task, ...s.tasks] }));
    },
    [],
  );

  const deleteTask = useCallback((id: string) => {
    setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) }));
  }, []);

  const moveTask = useCallback((id: string, status: TaskStatus) => {
    setState((s) => {
      const t = s.tasks.find((x) => x.id === id);
      if (!t || t.status === status) return s;
      return {
        ...s,
        tasks: s.tasks.map((x) => (x.id === id ? { ...x, status } : x)),
      };
    });
  }, []);

  return {
    tasks: state.tasks,
    storageOk: state.storageOk,
    addTask,
    deleteTask,
    moveTask,
  };
}
