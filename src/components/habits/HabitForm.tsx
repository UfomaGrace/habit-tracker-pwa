'use client';

import { useState } from 'react';
import type { Habit } from '@/types/habit';
import validateHabitName from '@/lib/validators';

interface HabitFormProps {
  onSave: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  initialHabit?: Habit;
}

export default function HabitForm({ onSave, onCancel, initialHabit }: HabitFormProps) {
  const [name, setName] = useState(initialHabit?.name || '');
  const [description, setDescription] = useState(initialHabit?.description || '');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validation = validateHabitName(name);
    if (!validation.valid) {
      setError(validation.error || 'Invalid name');
      return;
    }

    setIsSubmitting(true);

    const newHabit = {
      userId: '', // will be set by parent
      name: validation.value,
      description: description.trim(),
      frequency: 'daily' as const,
      completions: [],
    };

    onSave(newHabit);
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="habit-form" className="space-y-6">
      <div>
        <label htmlFor="habit-name-input" className="block text-sm font-medium mb-1">
          Habit Name
        </label>
        <input
          id="habit-name-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          required
          className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Drink Water"
        />
      </div>

      <div>
        <label htmlFor="habit-description-input" className="block text-sm font-medium mb-1">
          Description <span className="text-gray-400">(optional)</span>
        </label>
        <textarea
          id="habit-description-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Why is this habit important?"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Frequency</label>
        <select
          id="habit-frequency-select"
          value="daily"
          disabled
          className="w-full p-3 border border-gray-300 rounded-xl bg-gray-50"
        >
          <option value="daily">Daily</option>
        </select>
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 border border-gray-300 rounded-xl font-medium"
        >
          Cancel
        </button>
        <button
          data-testid="habit-save-button"
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : initialHabit ? 'Update Habit' : 'Create Habit'}
        </button>
      </div>
    </form>
  );
}