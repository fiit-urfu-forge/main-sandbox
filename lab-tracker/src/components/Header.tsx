import { FlaskConical, Plus } from 'lucide-react';

interface Props {
  onAdd: () => void;
}

export function Header({ onAdd }: Props) {
  return (
    <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FlaskConical className="w-7 h-7 text-purple-400" />
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
            Lab Tracker
          </h1>
        </div>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition-colors px-4 py-2 text-sm font-semibold text-white shadow-md"
        >
          <Plus className="w-4 h-4" />
          Новая задача
        </button>
      </div>
    </header>
  );
}
