import { useEffect, useRef, useState } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: { title: string; subject: string; deadline: string }) => void;
  subjectSuggestions: string[];
}

function todayIso(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

export function AddTaskModal({
  open,
  onClose,
  onSave,
  subjectSuggestions,
}: Props) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [deadline, setDeadline] = useState(todayIso());
  const [submitting, setSubmitting] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTitle('');
      setSubject('');
      setDeadline(todayIso());
      setSubmitting(false);
      setTimeout(() => titleRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const trimmedTitle = title.trim();
  const trimmedSubject = subject.trim();
  const canSave =
    trimmedTitle.length >= 1 &&
    trimmedTitle.length <= 80 &&
    trimmedSubject.length >= 1 &&
    trimmedSubject.length <= 40 &&
    !!deadline &&
    !submitting;

  const isPast = deadline && deadline < todayIso();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) return;
    setSubmitting(true);
    onSave({
      title: trimmedTitle,
      subject: trimmedSubject,
      deadline,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-[480px] bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-6"
      >
        <h2 className="text-xl font-semibold text-slate-100 mb-4">
          Новая задача
        </h2>

        <label className="block text-sm text-slate-300 mb-1">Название</label>
        <input
          ref={titleRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={80}
          placeholder="Напр. Лаб 4: индексы"
          className="w-full mb-3 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
        />

        <label className="block text-sm text-slate-300 mb-1">Предмет</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          maxLength={40}
          list="subject-suggestions"
          placeholder="Напр. Базы данных"
          className="w-full mb-3 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
        />
        <datalist id="subject-suggestions">
          {subjectSuggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>

        <label className="block text-sm text-slate-300 mb-1">Дедлайн</label>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="w-full mb-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:border-purple-500"
        />
        {isPast && (
          <p className="text-xs text-amber-400 mb-2">
            Внимание: дата в прошлом
          </p>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={!canSave}
            className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            Добавить
          </button>
        </div>
      </form>
    </div>
  );
}
