"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Session } from "@/types/auth";

export default function DashboardPage() {
  const router = useRouter();

  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSession = () => {
      const storedSession = localStorage.getItem("habit-tracker-session");

      if (!storedSession) {
        router.push("/login");
        return;
      }

      try {
        const parsedSession = JSON.parse(storedSession) as Session;
        setSession(parsedSession);
      } catch {
        localStorage.removeItem("habit-tracker-session");
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!session) {
    return null; // Redirect already happened
  }

  return (
    <div data-testid="dashboard-page" className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Signed in as <strong>{session.email}</strong>
            </span>
            <button
              id="auth-logout-button"
              onClick={() => {
                localStorage.removeItem("habit-tracker-session");
                router.push("/login");
              }}
              className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </header>

        <main>
          <p className="text-gray-500 text-center py-10">
            Habit management features coming in Phase 3...
          </p>
        </main>
      </div>
    </div>
  );
}
