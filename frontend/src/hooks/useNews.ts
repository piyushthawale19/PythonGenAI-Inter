import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFeeds, getFavorites, toggleFavorite, broadcastItems } from '../lib/api/news';
import toast from 'react-hot-toast';
import { NewsItem } from '../types';

export const useNewsFeed = () => {
  return useQuery<NewsItem[]>({
    queryKey: ['news'],
    queryFn: getFeeds,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};

export const useFavorites = () => {
  return useQuery<NewsItem[]>({
    queryKey: ['news', 'favorites'],
    queryFn: getFavorites,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};


export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_favorite }: { id: string; is_favorite: boolean }) =>
      toggleFavorite(id, is_favorite),
    onMutate: async ({ id, is_favorite }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['news'] });
      
      const previousNews = queryClient.getQueryData<NewsItem[]>(['news']);
      const previousFavorites = queryClient.getQueryData<NewsItem[]>(['news', 'favorites']);

      // Optimistically update news feed
      if (previousNews) {
        queryClient.setQueryData<NewsItem[]>(['news'], old => 
          old?.map(item => item.id === id ? { ...item, is_favorite: !is_favorite } : item)
        );
      }

      // Optimistically update favorites list
      if (previousFavorites) {
        if (is_favorite) {
          // Removing from favorites
          queryClient.setQueryData<NewsItem[]>(['news', 'favorites'], old => 
            old?.filter(item => item.id !== id)
          );
        } else {
          // Adding to favorites (find item in news if it's there)
          const itemToAdd = previousNews?.find(item => item.id === id);
          if (itemToAdd) {
            queryClient.setQueryData<NewsItem[]>(['news', 'favorites'], old => 
              [... (old || []), { ...itemToAdd, is_favorite: true }]
            );
          }
        }
      }

      return { previousNews, previousFavorites };
    },
    onError: (err, variables, context) => {
      if (context?.previousNews) {
        queryClient.setQueryData(['news'], context.previousNews);
      }
      if (context?.previousFavorites) {
        queryClient.setQueryData(['news', 'favorites'], context.previousFavorites);
      }
      toast.error('Failed to update favorite. Please check your connection.');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
};


export const useBroadcast = () => {
  return useMutation({
    mutationFn: broadcastItems,
    onSuccess: (data, variables) => {
      toast.success(`Successfully broadcasted to ${variables.platform}`);
    },
    onError: () => {
      toast.error('Failed to broadcast. Please try again later.');
    }
  });
};
