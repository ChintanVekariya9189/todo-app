import React, { useState, useMemo } from 'react';
import { useTodos } from './hooks/useTodos';
import { Todo, Status } from './types';
import { TodoFormModal } from './components/TodoFormModal';
import { TodoCard } from './components/TodoCard';
import { Plus, Search, ListTodo, Clock, CheckCircle2, ClipboardList } from 'lucide-react';

function App() {
  const { todos, addTodo, updateTodo, deleteTodo, moveTodo } = useTodos();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTodos = useMemo(() => {
    if (!searchQuery.trim()) return todos;
    const q = searchQuery.toLowerCase();
    return todos.filter(
      (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );
  }, [todos, searchQuery]);

  const listTodos = filteredTodos.filter((t) => t.status === 'List');
  const inProgressTodos = filteredTodos.filter((t) => t.status === 'In Progress');
  const doneTodos = filteredTodos.filter((t) => t.status === 'Done');

  const handleSubmit = (data: any) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data);
    } else {
      addTodo(data);
    }
    closeModal();
  };

  const openModal = (todo?: Todo) => {
    setEditingTodo(todo || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingTodo(null);
    setIsModalOpen(false);
  };

  const getAvailableStatuses = (currentStatus: Status): Status[] => {
    if (currentStatus === 'List') return ['List', 'In Progress'];
    if (currentStatus === 'In Progress') return ['List', 'In Progress', 'Done'];
    return ['In Progress', 'Done'];
  };

  const columns: {
    title: string;
    tasks: Todo[];
    status: Status;
    icon: React.ReactNode;
    accent: string;
    headerBg: string;
    badge: string;
    canEdit: boolean;
    canDelete: boolean;
  }[] = [
    {
      title: 'To Do',
      tasks: listTodos,
      status: 'List',
      icon: <ListTodo className="w-5 h-5" />,
      accent: 'border-t-indigo-500',
      headerBg: 'bg-indigo-50',
      badge: 'bg-indigo-100 text-indigo-700',
      canEdit: true,
      canDelete: true,
    },
    {
      title: 'In Progress',
      tasks: inProgressTodos,
      status: 'In Progress',
      icon: <Clock className="w-5 h-5" />,
      accent: 'border-t-amber-500',
      headerBg: 'bg-amber-50',
      badge: 'bg-amber-100 text-amber-700',
      canEdit: true,
      canDelete: false,
    },
    {
      title: 'Done',
      tasks: doneTodos,
      status: 'Done',
      icon: <CheckCircle2 className="w-5 h-5" />,
      accent: 'border-t-emerald-500',
      headerBg: 'bg-emerald-50',
      badge: 'bg-emerald-100 text-emerald-700',
      canEdit: false,
      canDelete: false,
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Page wrapper */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-6">

        {/* ─── Header ───────────────────────────── */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-xl p-3">
                <ClipboardList className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Task Manager</h1>
                <p className="text-white/70 text-sm">Organize your workflow</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-4">
              {[
                { label: 'To Do', count: listTodos.length, color: 'bg-indigo-400/40' },
                { label: 'In Progress', count: inProgressTodos.length, color: 'bg-amber-400/40' },
                { label: 'Done', count: doneTodos.length, color: 'bg-emerald-400/40' },
              ].map((s) => (
                <div key={s.label} className={`${s.color} rounded-xl px-4 py-2 text-center min-w-[70px]`}>
                  <div className="text-2xl font-bold text-white">{s.count}</div>
                  <div className="text-white/70 text-xs font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
                <input
                  placeholder="Search tasks…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/15 border border-white/25 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
                />
              </div>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 h-10 px-5 rounded-xl bg-white text-indigo-700 font-semibold text-sm shadow-md hover:bg-indigo-50 transition-all active:scale-95 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>
          </div>
        </div>

        {/* ─── Kanban Board ─────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => (
            <div
              key={col.status}
              className={`bg-white rounded-2xl shadow-lg border-t-4 ${col.accent} flex flex-col overflow-hidden`}
              style={{ minHeight: 520 }}
            >
              {/* Column header */}
              <div className={`${col.headerBg} px-5 py-4 flex items-center justify-between border-b border-gray-100`}>
                <div className="flex items-center gap-2 font-semibold text-gray-700">
                  {col.icon}
                  {col.title}
                </div>
                <span className={`${col.badge} text-xs font-bold px-2.5 py-1 rounded-full`}>
                  {col.tasks.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {col.tasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-40 rounded-xl border-2 border-dashed border-gray-200">
                    <div className="text-gray-300 mb-2">{col.icon}</div>
                    <p className="text-gray-400 text-sm">No tasks here</p>
                  </div>
                ) : (
                  col.tasks.map((todo) => (
                    <TodoCard
                      key={todo.id}
                      todo={todo}
                      onEdit={openModal}
                      onDelete={deleteTodo}
                      onMove={moveTodo}
                      canEdit={col.canEdit}
                      canDelete={col.canDelete}
                      availableStatuses={getAvailableStatuses(todo.status)}
                    />
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      <TodoFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        defaultValues={editingTodo}
      />
    </div>
  );
}

export default App;
