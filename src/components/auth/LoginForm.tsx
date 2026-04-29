'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/auth';

export default function LoginForm() {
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

const user = users.find(
  (u) => u.email === email && u.password === password
);

    if (user) {
      const session = { userId: user.id, email: user.email };
      localStorage.setItem('habit-tracker-session', JSON.stringify(session));
      router.push('/dashboard');
    } else {
      setError('Invalid email or password');
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="login-form">
      <div>
        <label htmlFor="auth-login-email" className="block text-sm font-medium mb-1">Email</label>
        <input
          id="auth-login-email"
          type="email"
          value={email}
          data-testid="auth-login-email"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="auth-login-password" className="block text-sm font-medium mb-1">Password</label>
        <input
          id="auth-login-password"
          type="password"
          value={password}
          data-testid="auth-login-password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        id="auth-login-submit"
        type="submit"
        data-testid="auth-login-submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-medium disabled:opacity-50"
      >
        {isLoading ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}