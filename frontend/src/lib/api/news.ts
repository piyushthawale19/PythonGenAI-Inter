import { api } from './axios';
import { NewsItem } from '../../types';

// Mock data fallback
const createMocks = () => [
  { id: '1', title: 'OpenAI Releases GPT-5', summary: 'A breakthrough in logical reasoning systems.', source: 'OpenAI', published_at: new Date().toISOString(), url: '#', is_favorite: false },
  { id: '2', title: 'Gemini updates announced', summary: 'Google updates Gemini multimodalities.', source: 'Google AI', published_at: new Date().toISOString(), url: '#', is_favorite: true },
  { id: '3', title: 'Claude 3.5 Opus introduced', summary: 'Anthropic brings new frontiers in AI text generation natively.', source: 'Anthropic', published_at: new Date().toISOString(), url: '#', is_favorite: false }
];

export const getFeeds = async (): Promise<NewsItem[]> => {
  const { data } = await api.get('/api/news');
  return data;
};

export const getFavorites = async (): Promise<NewsItem[]> => {
  const { data } = await api.get('/api/news/favorites');
  return data;
};


export const toggleFavorite = async (id: string, is_favorite: boolean): Promise<any> => {
  if (is_favorite) {
    // Already favorite, so we want to remove it
    const { data } = await api.delete(`/api/news/favorites/${id}`);
    return data;
  } else {
    // Not favorite, so we want to add it
    const { data } = await api.post(`/api/news/favorites`, { news_item_id: parseInt(id) });
    return data;
  }
};


export const broadcastItems = async (payload: { platform: string, news_item_id: number }) => {
  const { data } = await api.post('/api/broadcast/', payload);
  return data;
};

