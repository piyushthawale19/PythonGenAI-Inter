'use client';
import { useFavorites, useToggleFavorite } from '../../../hooks/useNews';
import { useStore } from '../../../store';
import { NewsTable } from '../../../components/news/NewsTable';
import { Star } from 'lucide-react';

export default function Favorites() {
  const { data: favorites, isLoading, isError } = useFavorites();
  const { mutate: toggleFavorite, isPending } = useToggleFavorite();
  const { openBroadcastModal } = useStore();


  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-lg font-semibold text-gray-900">Unable to load favorites</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight flex items-center gap-2">
            <Star className="h-8 w-8 text-indigo-600 fill-indigo-600" />
            Saved Stories
          </h1>
          <p className="mt-2 text-sm text-gray-500">Your curated list of important news, papers, and announcements.</p>
        </div>
      </div>

      <div className="mt-8 flow-root">
        {isLoading ? (
          <div className="animate-pulse flex flex-col gap-4">
            <div className="h-10 bg-gray-200 rounded-md"></div>
            <div className="h-10 bg-gray-200 rounded-md"></div>
            <div className="h-10 bg-gray-200 rounded-md"></div>
          </div>
        ) : (favorites && favorites.length > 0) ? (
          <NewsTable 
            items={favorites} 
            onFavorite={item => toggleFavorite({ id: item.id.toString(), is_favorite: item.is_favorite })}
            onBroadcast={openBroadcastModal}
          />

        ) : (
          <div className="text-center bg-white py-14 shadow-sm ring-1 ring-gray-900/5 sm:rounded-lg">
            <Star className="mx-auto h-12 w-12 text-gray-300" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No favorites yet</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by pinning articles you want to broadcast later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
