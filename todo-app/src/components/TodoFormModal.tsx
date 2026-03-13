import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Todo } from '../types';
import { X, AlertCircle } from 'lucide-react';

const schema = yup
  .object({
    title: yup
      .string()
      .required('Title is required')
      .min(3, 'Title must be at least 3 characters'),
    description: yup
      .string()
      .required('Description is required')
      .min(5, 'Description must be at least 5 characters'),
    priority: yup
      .string()
      .oneOf(['Low', 'Medium', 'High'], 'Please select a valid priority')
      .required('Priority is required'),
  })
  .required();

type FormData = yup.InferType<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  defaultValues?: Partial<Todo> | null;
}

export const TodoFormModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, defaultValues }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'Low',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: defaultValues?.title ?? '',
        description: defaultValues?.description ?? '',
        priority: defaultValues?.priority ?? 'Low',
      });
    }
  }, [isOpen, defaultValues, reset]);

  if (!isOpen) return null;

  const isEditing = Boolean(defaultValues?.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in">
        {/* Color accent top bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {isEditing ? 'Edit Task' : 'Create New Task'}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {isEditing ? 'Update the details below' : 'Fill in the details to create your task'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-5">

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              {...register('title')}
              placeholder="e.g. Design the landing page"
              className={`w-full h-10 px-3.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2
                ${errors.title
                  ? 'border-red-300 bg-red-50 focus:ring-red-300'
                  : 'border-gray-200 bg-gray-50 focus:ring-indigo-300 focus:border-indigo-400'
                }`}
            />
            {errors.title && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <p className="text-red-500 text-xs">{errors.title.message}</p>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register('description')}
              placeholder="Describe the task in detail…"
              rows={4}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 resize-none
                ${errors.description
                  ? 'border-red-300 bg-red-50 focus:ring-red-300'
                  : 'border-gray-200 bg-gray-50 focus:ring-indigo-300 focus:border-indigo-400'
                }`}
            />
            {errors.description && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <p className="text-red-500 text-xs">{errors.description.message}</p>
              </div>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Priority <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Low', 'Medium', 'High'] as const).map((p) => (
                <label key={p} className="cursor-pointer">
                  <input
                    {...register('priority')}
                    type="radio"
                    value={p}
                    className="sr-only peer"
                  />
                  <div className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 text-sm font-medium transition-all
                    peer-checked:border-indigo-500 peer-checked:bg-indigo-50 peer-checked:text-indigo-700
                    border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50
                    ${p === 'Low' ? 'peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:text-emerald-700' : ''}
                    ${p === 'Medium' ? 'peer-checked:border-amber-500 peer-checked:bg-amber-50 peer-checked:text-amber-700' : ''}
                    ${p === 'High' ? 'peer-checked:border-red-500 peer-checked:bg-red-50 peer-checked:text-red-700' : ''}
                  `}>
                    <span className={`w-2 h-2 rounded-full
                      ${p === 'Low' ? 'bg-emerald-500' : ''}
                      ${p === 'Medium' ? 'bg-amber-500' : ''}
                      ${p === 'High' ? 'bg-red-500' : ''}
                    `} />
                    {p}
                  </div>
                </label>
              ))}
            </div>
            {errors.priority && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <p className="text-red-500 text-xs">{errors.priority.message}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all active:scale-95 disabled:opacity-60"
            >
              {isEditing ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
