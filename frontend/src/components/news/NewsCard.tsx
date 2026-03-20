import React from 'react';
import { Button } from '../ui/Button';
import { Star, Link as LinkIcon, Share2 } from 'lucide-react';
import { NewsItem } from '../../types';

interface NewsCardProps {
  item: NewsItem;
  onFavorite: (item: NewsItem) => void;
  onBroadcast: (item: NewsItem) => void;
  isUpdating: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ item, onFavorite, onBroadcast, isUpdating }) => {
  return (
    <div className="flex flex-col h-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md">
      {/* Top Section: Source and Date */}
      <div className="flex justify-between items-center text-xs text-gray-500 font-medium mb-4">
        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md">{item.source.name}</span>
        <time dateTime={item.published_at}>
          {new Date(item.published_at).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </time>
      </div>
      
      {/* Middle Section: Title and Summary (Flex-1 to push footer down) */}
      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-900 leading-tight line-clamp-2">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-4">
          {item.summary}
        </p>
      </div>

      {/* Bottom Section: Actions */}
      <div className="mt-6 pt-4 flex items-center justify-between border-t border-gray-100">
        <Button 
          variant="ghost" 
          onClick={() => onFavorite(item)}
          disabled={isUpdating}
          className={`!px-2 !py-1 ${item.is_favorite ? 'text-indigo-600' : 'text-gray-400 hover:text-indigo-600'}`}
        >
          <Star className={`h-5 w-5 ${item.is_favorite ? 'fill-current' : ''}`} />
        </Button>
        
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            onClick={() => onBroadcast(item)}
            className="!px-2 !py-1 text-gray-400 hover:text-green-600"
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" className="!px-2 !py-1 text-gray-400 hover:text-blue-600">
              <LinkIcon className="h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
