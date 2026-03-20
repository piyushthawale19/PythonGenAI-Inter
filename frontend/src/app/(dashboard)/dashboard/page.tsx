'use client';
import { useNewsFeed, useToggleFavorite } from '../../../hooks/useNews';
import { useStore } from '../../../store';
import { NewsCard } from '../../../components/news/NewsCard';
import { NewsCardSkeleton } from '../../../components/ui/Loader';
import { SearchBar } from '../../../components/ui/SearchBar';
import { FilterDropdown } from '../../../components/ui/FilterDropdown';
import { Button } from '../../../components/ui/Button';
import { Newspaper, RefreshCw } from 'lucide-react';

import { useMemo, useState } from 'react';
import { api } from '../../../lib/api/axios';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { data: items, isLoading, isError, refetch } = useNewsFeed();
  const { mutate: toggleFavorite, isPending } = useToggleFavorite();

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      await api.post('/api/admin/refresh-feeds');
      await refetch();
      toast.success('Latest news fetched from 20+ sources!');
    } catch (e) {
      toast.error('Failed to sync news. Refresh again later.');
    } finally {
      setIsRefreshing(false);
    }
  };
  
  const { 
    searchTerm, 
    sourceFilter, 
    setSearchTerm, 
    setSourceFilter,
    openBroadcastModal 
  } = useStore();

  const sources = useMemo(() => {
    if (!items) return [];
    return Array.from(new Set(items.map(item => item.source.name))).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!items) return [];
    return items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.summary.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSource = sourceFilter ? item.source.name === sourceFilter : true;
      return matchesSearch && matchesSource;
    }).sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
  }, [items, searchTerm, sourceFilter]);


  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-lg font-semibold text-gray-900">Unable to load feed</h2>
        <p className="mt-2 text-sm text-gray-500">Please make sure the backend is running at http://localhost:8000</p>
        <Button onClick={() => refetch()} variant="primary" className="mt-4">Retry Connection</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight flex items-center gap-2">
            <Newspaper className="h-8 w-8 text-indigo-600" />
            AI News Feed
          </h1>
          <p className="mt-2 text-sm text-gray-500">Stay updated with the latest AI breakthroughs, papers, and models.</p>
        </div>
        <div>
          <Button 
            onClick={handleManualRefresh} 
            disabled={isRefreshing}
            className="flex items-center gap-2 shadow-sm"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Sync Recent News
          </Button>
        </div>
      </div>


      <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex-1">
          <SearchBar 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>
        <div className="w-full sm:w-64">
          <FilterDropdown 
            options={sources} 
            value={sourceFilter} 
            onChange={setSourceFilter} 
            label="All Sources" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
        ) : filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <NewsCard 
              key={item.id} 
              item={item} 
              onFavorite={(item) => toggleFavorite({ id: item.id, is_favorite: item.is_favorite })}
              onBroadcast={openBroadcastModal}
              isUpdating={isPending}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900">No results</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
