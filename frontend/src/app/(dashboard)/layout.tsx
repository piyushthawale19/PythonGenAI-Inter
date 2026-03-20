'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../components/layout/Sidebar';
import { Navbar } from '../../components/layout/Navbar';
import { BroadcastModal } from '../../components/BroadcastModal';
import { useAuthStore } from '../../store/authStore';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { token, user, hydrate, isHydrated } = useAuthStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (isHydrated && !token && typeof window !== 'undefined' && localStorage.getItem('token') === null) {
      router.push('/login');
    }
  }, [token, router, isHydrated]);

  if (!isHydrated) {
    return null; // Or a loading spinner
  }

  if (!token) {
    return null;
  }

  return (
    <div className="h-full bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 h-full">
            {children}
          </div>
        </main>
        <BroadcastModal />
      </div>
    </div>
  );
}
