import React from 'react';
import { NewsItem } from '../../types';
import { Button } from '../ui/Button';
import { Star, Link as LinkIcon, Share2 } from 'lucide-react';

interface NewsTableProps {
  items: NewsItem[];
  onFavorite: (item: NewsItem) => void;
  onBroadcast: (item: NewsItem) => void;
  isUpdatingId?: string | null;
}

export const NewsTable: React.FC<NewsTableProps> = ({ items, onFavorite, onBroadcast, isUpdatingId }) => {
  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
              Title & Source
            </th>
            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
              Published
            </th>
            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 text-right">
              Options
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
              <td className="whitespace-normal py-4 pl-4 pr-3 text-sm sm:pl-6">
                <div className="font-medium text-gray-900">{item.title}</div>
                <div className="text-gray-500 mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                    {item.source.name}

                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                {new Date(item.published_at).toLocaleDateString()}
              </td>
              <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => onFavorite(item)}
                    disabled={isUpdatingId === item.id}
                    className={`!px-2 !py-1 ${item.is_favorite ? 'text-indigo-600' : 'text-gray-400 hover:text-indigo-600'}`}
                  >
                    <Star className={`h-4 w-4 ${item.is_favorite ? 'fill-current' : ''}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onBroadcast(item)}
                    className="!px-2 !py-1 text-gray-400 hover:text-green-600"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" className="!px-2 !py-1 text-gray-400 hover:text-blue-600">
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
