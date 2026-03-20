'use client';
import { Search, Filter, RefreshCw, Menu } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Topbar({
  title,
  searchQuery,
  setSearchQuery,
  onRefresh,
  isRefreshing,
}: {
  title: string;
  searchQuery?: string;
  setSearchQuery?: (val: string) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}) {
  const { user } = useAuthStore();

  return (
    <div className="h-16 bg-[var(--bg-elevated)] border-b border-[var(--border)] flex items-center justify-between px-6 sticky top-0 z-10 w-full">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-[var(--accent-primary)]">
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="font-mono text-xl font-bold tracking-wider text-[var(--text-primary)]">{title}</h2>
      </div>

      <div className="flex items-center gap-4 flex-1 justify-end max-w-xl">
        {setSearchQuery && (
          <div className="relative w-full max-w-xs hidden sm:block">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border)] rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
          </div>
        )}

        <button className="p-2 rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors hidden sm:block">
          <Filter className="w-5 h-5" />
        </button>

        {onRefresh && (
          <button
            onClick={onRefresh}
            className="p-2 rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin text-[var(--accent-primary)]' : ''}`} />
          </button>
        )}

        <div className="md:hidden w-8 h-8 rounded-full bg-[var(--accent-secondary)] flex items-center justify-center text-white font-bold text-sm">
          {user?.name?.charAt(0) || 'U'}
        </div>
      </div>
    </div>
  );
}
