'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/auth';

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const users = JSON.parse(
  localStorage.getItem('habit-tracker-users') || '[]'
) as User[];

    // Check for duplicate email
    if (users.some((u) => u.email === email)) {
      setError('User already exists');
      setIsLoading(false);
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('habit-tracker-users', JSON.stringify(users));

    // Create session
    const session = { userId: newUser.id, email: newUser.email };
    localStorage.setItem('habit-tracker-session', JSON.stringify(session));

    router.push('/dashboard');
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="auth-signup-email" className="block text-sm font-medium mb-1">Email</label>
        <input
          id="auth-signup-email"
          type="email"
          value={email}
          data-testid="auth-signup-email"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="auth-signup-password" className="block text-sm font-medium mb-1">Password</label>
        <input
          id="auth-signup-password"
          type="password"
          value={password}
          data-testid="auth-signup-password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        id="auth-signup-submit"
        type="submit"
        data-testid="auth-signup-submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-medium disabled:opacity-50"
      >
        {isLoading ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  );
}