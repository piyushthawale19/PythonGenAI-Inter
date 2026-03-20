import { create } from 'zustand';
import { NewsItem } from '../types';

interface AppState {
  searchTerm: string;
  sourceFilter: string;
  setSearchTerm: (term: string) => void;
  setSourceFilter: (source: string) => void;
  resetFilters: () => void;
  
  broadcastModalOpen: boolean;
  selectedForBroadcast: NewsItem | null;
  openBroadcastModal: (item: NewsItem) => void;
  closeBroadcastModal: () => void;
}

export const useStore = create<AppState>((set) => ({
  searchTerm: '',
  sourceFilter: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
  setSourceFilter: (source) => set({ sourceFilter: source }),
  resetFilters: () => set({ searchTerm: '', sourceFilter: '' }),
  
  broadcastModalOpen: false,
  selectedForBroadcast: null,
  openBroadcastModal: (item) => set({ broadcastModalOpen: true, selectedForBroadcast: item }),
  closeBroadcastModal: () => set({ broadcastModalOpen: false, selectedForBroadcast: null }),
}));
