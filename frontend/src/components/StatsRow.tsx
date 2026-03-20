'use client';
import { motion } from 'framer-motion';
import { Layers, Zap, Hash, Star } from 'lucide-react';

export default function StatsRow({
  totalSources,
  itemsToday,
  newSinceVisit,
  favoritesCount,
}: {
  totalSources: number;
  itemsToday: number;
  newSinceVisit: number;
  favoritesCount: number;
}) {
  const stats = [
    { label: 'Total Sources', value: totalSources, icon: Layers, color: 'text-[var(--accent-primary)]' },
    { label: 'Items Today', value: itemsToday, icon: Hash, color: 'text-[var(--text-primary)]' },
    { label: 'New Since Last Visit', value: newSinceVisit, icon: Zap, color: 'text-[var(--accent-success)]' },
    { label: 'Favorites', value: favoritesCount, icon: Star, color: 'text-[var(--accent-secondary)]' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-[var(--bg-elevated)] border border-[var(--border)] p-4 rounded-md flex items-center justify-between group hover:border-[var(--text-muted)] transition-colors"
        >
          <div>
            <p className="text-sm font-mono text-[var(--text-muted)] tracking-tight mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold font-sans ${stat.color}`}>{stat.value}</p>
          </div>
          <stat.icon className={`w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity ${stat.color}`} />
        </motion.div>
      ))}
    </div>
  );
}
