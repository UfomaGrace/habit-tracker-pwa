'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '@/components/shared/SplashScreen';

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate splash screen delay (800-2000ms)
    const timer = setTimeout(() => {
      const session = localStorage.getItem('habit-tracker-session');
      
      if (session) {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
      setIsLoading(false);
    }, 1200); // Good testable duration

    return () => clearTimeout(timer);
  }, [router]);

  if (isLoading) {
    return <SplashScreen />;
  }

  return null; // Will redirect anyway
}