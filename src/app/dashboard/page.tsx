'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Habit } from '@/types/habit';
import HabitForm from '@/components/habits/HabitForm';
import  getHabitSlug  from '@/lib/slug';
import calculateCurrentStreak  from '@/lib/streaks';
import { toggleHabitCompletion } from '@/lib/habits';
import { Session } from '@/types/auth';

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [habitToDelete, setHabitToDelete] = useState<Habit | null>(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const initializeDashboard = () => {
      const storedSession = localStorage.getItem('habit-tracker-session');
      if (!storedSession) {
        router.push('/login');
        return;
      }

      try {
        const parsedSession = JSON.parse(storedSession);
        setSession(parsedSession);

        const allHabits: Habit[] = JSON.parse(localStorage.getItem('habit-tracker-habits') || '[]');
        const userHabits = allHabits.filter((h) => h.userId === parsedSession.userId);
        setHabits(userHabits);
      } catch {
        localStorage.removeItem('habit-tracker-session');
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    initializeDashboard();
  }, [router]);

  const saveHabitsToStorage = (updatedHabits: Habit[]) => {
    localStorage.setItem('habit-tracker-habits', JSON.stringify(updatedHabits));
    setHabits(updatedHabits);
  };

  const handleCreateOrUpdateHabit = (newHabitData: Omit<Habit, 'id' | 'createdAt'>) => {
    if (!session) return;
    const allHabits: Habit[] = JSON.parse(localStorage.getItem('habit-tracker-habits') || '[]');

    if (editingHabit) {
      const updatedHabits = allHabits.map(h =>
        h.id === editingHabit.id ? { ...h, ...newHabitData } : h
      );
      saveHabitsToStorage(updatedHabits);
      setEditingHabit(null);
    } else {
      const newHabit: Habit = {
        ...newHabitData,
        id: Date.now().toString(),
        userId: session.userId,
        createdAt: new Date().toISOString(),
      };
      saveHabitsToStorage([...allHabits, newHabit]);
    }
    setShowForm(false);
  };

  const handleToggleCompletion = (habit: Habit) => {
    const updatedHabit = toggleHabitCompletion(habit, today);
    
    const allHabits = JSON.parse(localStorage.getItem('habit-tracker-habits') || '[]');
    const updatedAll = allHabits.map((h: Habit) =>
      h.id === habit.id ? updatedHabit : h
    );
    
    saveHabitsToStorage(updatedAll);
  };

  const handleDeleteHabit = () => {
    if (!habitToDelete) return;
    
    const allHabits = JSON.parse(localStorage.getItem('habit-tracker-habits') || '[]');
    const updatedHabits = allHabits.filter((h: Habit) => h.id !== habitToDelete.id);
    
    saveHabitsToStorage(updatedHabits);
    setHabitToDelete(null);
  };

  // Open modals
  const openCreateModal = () => { setEditingHabit(null); setShowForm(true); };
  const openEditModal = (habit: Habit) => { setEditingHabit(habit); setShowForm(true); };
  const closeModal = () => { setShowForm(false); setEditingHabit(null); };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!session) return null;

  return (
    <div data-testid="dashboard-page" className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Habits</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Signed in as <strong>{session.email}</strong></span>
            <button id="auth-logout-button" onClick={() => { localStorage.removeItem('habit-tracker-session'); router.push('/login'); }}
              className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100">
              Logout
            </button>
          </div>
        </header>

        <button data-testid="create-habit-button" onClick={openCreateModal}
          className="mb-8 w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl font-medium flex items-center gap-2 hover:bg-blue-700">
          + New Habit
        </button>

        {habits.length === 0 ? (
          <div data-testid="empty-state" className="bg-white border-2 border-dashed border-gray-300 rounded-3xl p-12 text-center">
            <p className="text-gray-500 text-lg">No habits yet</p>
            <p className="text-gray-400 mt-2">Create your first habit to get started</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {habits.map((habit) => {
              const slug = getHabitSlug(habit.name);
              const currentStreak = calculateCurrentStreak(habit.completions, today);
              const isCompletedToday = habit.completions.includes(today);

              return (
                <div key={habit.id} data-testid={`habit-card-${slug}`} 
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center gap-4">
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl">{habit.name}</h3>
                    {habit.description && <p className="text-gray-600 mt-1">{habit.description}</p>}
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Streak */}
                    <div data-testid={`habit-streak-${slug}`} className="text-center">
                      <div className="text-2xl font-bold text-orange-500">{currentStreak}</div>
                      <div className="text-xs text-gray-500 -mt-1">day streak</div>
                    </div>

                    {/* Complete Button */}
                    <button
                      data-testid={`habit-complete-${slug}`}
                      onClick={() => handleToggleCompletion(habit)}
                      className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                        isCompletedToday 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      {isCompletedToday ? '✅ Done' : 'Mark Done'}
                    </button>

                    {/* Edit & Delete */}
                    <button data-testid={`habit-edit-${slug}`} onClick={() => openEditModal(habit)}
                      className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100">
                      Edit
                    </button>
                    <button data-testid={`habit-delete-${slug}`} onClick={() => setHabitToDelete(habit)}
                      className="px-4 py-2 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50">
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingHabit ? 'Edit Habit' : 'Create New Habit'}
            </h2>
            <HabitForm
              onSave={handleCreateOrUpdateHabit}
              onCancel={closeModal}
              initialHabit={editingHabit || undefined}
            />
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {habitToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Delete Habit?</h3>
            <p className="text-gray-600 mb-8">
              Are you sure you want to delete <strong>{habitToDelete.name}</strong>?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setHabitToDelete(null)}
                className="flex-1 py-3 border rounded-xl">Cancel</button>
              <button data-testid="confirm-delete-button" onClick={handleDeleteHabit}
                className="flex-1 py-3 bg-red-600 text-white rounded-xl">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}