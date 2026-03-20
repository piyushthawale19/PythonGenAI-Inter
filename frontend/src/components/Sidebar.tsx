'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Star, Share2, Settings, LogOut, Webhook } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Favorites', href: '/favorites', icon: Star },
    { name: 'Broadcast', href: '/broadcast', icon: Share2 },
    { name: 'Settings', href: '#', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-[var(--bg-elevated)] border-r border-[var(--border)] flex flex-col justify-between hidden md:flex sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-10 text-[var(--accent-primary)]">
          <Webhook className="w-8 h-8" />
          <h1 className="font-mono text-xl font-bold tracking-widest">CULINDA</h1>
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-[var(--accent-primary)] mt-1"
          />
        </div>

        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 ${
                  isActive 
                    ? 'bg-[var(--accent-primary)] bg-opacity-10 text-[var(--accent-primary)]' 
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-6 border-t border-[var(--border)]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[var(--accent-secondary)] flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">{user?.name || 'Guest User'}</p>
            <p className="text-xs text-[var(--text-muted)] truncate max-w-[120px]">{user?.email || 'Not logged in'}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2 text-[var(--text-muted)] hover:text-[var(--accent-danger)] transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
