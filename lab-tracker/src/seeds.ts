import type { Task } from './types';

function isoDateOffset(days: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function buildSeeds(): Task[] {
  const now = Date.now();
  return [
    {
      id: crypto.randomUUID(),
      title: 'Лаб 3: нормализация БД',
      subject: 'Базы данных',
      deadline: isoDateOffset(2),
      status: 'todo',
      createdAt: now - 5000,
    },
    {
      id: crypto.randomUUID(),
      title: 'Паттерн Observer',
      subject: 'ООП',
      deadline: isoDateOffset(5),
      status: 'in_progress',
      createdAt: now - 4000,
    },
    {
      id: crypto.randomUUID(),
      title: 'Настройка VLAN',
      subject: 'Сети',
      deadline: isoDateOffset(10),
      status: 'todo',
      createdAt: now - 3000,
    },
    {
      id: crypto.randomUUID(),
      title: 'Курсовая: ER-диаграмма',
      subject: 'Базы данных',
      deadline: isoDateOffset(-3),
      status: 'done',
      createdAt: now - 2000,
    },
    {
      id: crypto.randomUUID(),
      title: 'Лаб 2: наследование',
      subject: 'ООП',
      deadline: isoDateOffset(1),
      status: 'in_progress',
      createdAt: now - 1000,
    },
  ];
}
