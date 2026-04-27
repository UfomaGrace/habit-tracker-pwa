'use client';

export default function SplashScreen() {
  return (
    <div 
      data-testid="splash-screen"
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-black text-white"
    >
      <div className="text-center">
        <h1 className="text-7xl font-bold tracking-tight mb-4">Habit Tracker</h1>
        <p className="text-xl text-gray-400">Build better habits, one day at a time</p>
      </div>
    </div>
  );
}