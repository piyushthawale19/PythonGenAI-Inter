import { create } from 'zustand';

import { Source } from '../types';

export interface NewsItem {
  id: string;
  source: Source;
  title: string;
  summary: string;
  published_at: string;
  url: string;
  is_favorite?: boolean;
}


interface NewsState {
  news: NewsItem[];
  favorites: NewsItem[];
  setNews: (news: NewsItem[]) => void;
  setFavorites: (favorites: NewsItem[]) => void;
  toggleFavorite: (item: NewsItem) => void;
  removeFavorite: (id: string) => void;
}

export const useNewsStore = create<NewsState>((set, get) => ({
  news: [],
  favorites: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('favorites') || '[]') : [],
  setNews: (news) => set({ news }),
  setFavorites: (favorites) => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
    set({ favorites });
  },
  toggleFavorite: (item) => {
    const currentFavs = get().favorites;
    const isFav = currentFavs.some((fav) => fav.id === item.id);
    let newFavs;
    if (isFav) {
      newFavs = currentFavs.filter((fav) => fav.id !== item.id);
    } else {
      newFavs = [...currentFavs, { ...item, is_favorite: true }];
    }
    localStorage.setItem('favorites', JSON.stringify(newFavs));
    set({ favorites: newFavs });
  },
  removeFavorite: (id) => {
    const newFavs = get().favorites.filter((fav) => fav.id !== id);
    localStorage.setItem('favorites', JSON.stringify(newFavs));
    set({ favorites: newFavs });
  },
}));
