import React from 'react';
import { Todo, Status } from '../types';
import { Edit2, Trash2, ArrowRight } from 'lucide-react';

const priorityConfig = {
  Low: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  Medium: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' },
  High: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
};

interface Props {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: Status) => void;
  canEdit: boolean;
  canDelete: boolean;
  availableStatuses: Status[];
}

export const TodoCard: React.FC<Props> = ({
  todo,
  onEdit,
  onDelete,
  onMove,
  canEdit,
  canDelete,
  availableStatuses,
}) => {
  const p = priorityConfig[todo.priority];

  const nextStatus: Status | null =
    todo.status === 'List'
      ? 'In Progress'
      : todo.status === 'In Progress'
      ? 'Done'
      : null;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Top color strip based on priority */}
      <div
        className={`h-1 w-full ${
          todo.priority === 'High'
            ? 'bg-red-400'
            : todo.priority === 'Medium'
            ? 'bg-amber-400'
            : 'bg-emerald-400'
        }`}
      />

      <div className="p-4">
        {/* Row 1: priority badge + actions */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${p.bg} ${p.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
            {todo.priority}
          </span>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {canEdit && (
              <button
                onClick={() => onEdit(todo)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                aria-label="Edit task"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            )}
            {canDelete && (
              <button
                onClick={() => onDelete(todo.id)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                aria-label="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-800 text-sm mb-1.5 leading-snug" style={{ wordBreak: 'break-word' }}>
          {todo.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-xs leading-relaxed mb-4" style={{ wordBreak: 'break-word' }}>
          {todo.description}
        </p>

        {/* Move button */}
        {nextStatus && (
          <button
            onClick={() => onMove(todo.id, nextStatus)}
            className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all active:scale-95
              ${nextStatus === 'In Progress'
                ? 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }
            `}
          >
            Move to {nextStatus}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
