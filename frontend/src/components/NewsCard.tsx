'use client';
import { motion } from 'framer-motion';
import { Star, Link as LinkIcon, Share2 } from 'lucide-react';
import SourceBadge from './SourceBadge';
import type { NewsItem } from '../store/newsStore';

export default function NewsCard({
  item,
  isFavorite,
  onToggleFavorite,
  onBroadcast,
}: {
  item: NewsItem;
  isFavorite: boolean;
  onToggleFavorite: (item: NewsItem) => void;
  onBroadcast: (item: NewsItem) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[var(--bg-card)] border border-[var(--border)] rounded-md p-5 flex flex-col justify-between h-72 hover:shadow-[0_0_15px_-3px_var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all duration-300 group"
    >
      <div>
        <div className="flex justify-between items-start mb-3">
          <SourceBadge source={item.source.name} />
          <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
            {new Date(item.published_at).toLocaleDateString()}
          </span>
        </div>
        
        <h3 className="font-sans font-bold text-lg mb-2 text-[var(--text-primary)] line-clamp-2 leading-tight">
          {item.title}
        </h3>
        
        <p className="text-sm text-[var(--text-muted)] line-clamp-3 mb-4 leading-relaxed group-hover:text-gray-300 transition-colors">
          {item.summary}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 mt-auto">
        <div className="flex items-center gap-3 ml-auto">

          <button 
            onClick={() => onToggleFavorite(item)}
            className={`p-1.5 rounded transition-all flex items-center gap-1 text-xs font-mono font-medium ${
              isFavorite 
                ? 'text-[var(--accent-primary)] bg-[var(--accent-primary)]/10' 
                : 'text-[var(--text-muted)] hover:text-white hover:bg-[var(--bg-elevated)]'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-[var(--accent-primary)]' : ''}`} />
          </button>
          
          <button 
            onClick={() => onBroadcast(item)}
            className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--accent-success)] hover:bg-[var(--bg-elevated)] transition-all"
            title="Broadcast"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <a 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-elevated)] transition-all"
            title="View original"
          >
            <LinkIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
