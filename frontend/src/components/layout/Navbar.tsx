import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { Bell, Search, Menu } from 'lucide-react';

export const Navbar = () => {
  const { user } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center gap-x-4 lg:hidden">
          <button type="button" className="-m-2.5 p-2.5 text-gray-700">
            <span className="sr-only">Open sidebar</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="h-6 w-px bg-gray-200" aria-hidden="true" />
        </div>

        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 justify-end">
          <div className="flex items-center gap-x-4 lg:gap-x-6">
            <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
              <span className="sr-only">View notifications</span>
              <Bell className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

            <div className="relative flex items-center">
              <span className="flex items-center gap-x-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-bold">
                  {user?.name?.[0] || 'U'}
                </span>
                <span className="hidden lg:flex lg:items-center">
                  <span className="text-sm font-semibold leading-6 text-gray-900" aria-hidden="true">
                    {user?.name || 'Guest User'}
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
