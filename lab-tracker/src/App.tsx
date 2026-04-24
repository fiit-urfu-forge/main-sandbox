import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { StatsBar } from './components/StatsBar';
import { Board } from './components/Board';
import { AddTaskModal } from './components/AddTaskModal';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const { tasks, storageOk, addTask, deleteTask, moveTask } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);

  const subjectSuggestions = useMemo(() => {
    return Array.from(new Set(tasks.map((t) => t.subject))).sort();
  }, [tasks]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAdd={() => setModalOpen(true)} />

      {!storageOk && (
        <div className="bg-amber-500/20 border-b border-amber-500/40 text-amber-200 text-sm text-center py-2 px-4">
          localStorage недоступен — данные будут жить только в памяти вкладки.
        </div>
      )}

      <StatsBar tasks={tasks} />
      <Board tasks={tasks} onDelete={deleteTask} onMove={moveTask} />

      <AddTaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={addTask}
        subjectSuggestions={subjectSuggestions}
      />
    </div>
  );
}
