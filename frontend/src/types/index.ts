export interface Source {
  id: number;
  name: string;
  url: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: Source;
  published_at: string;
  url: string;
  is_favorite: boolean;
}


export interface BroadcastPayload {
  platform: 'email' | 'linkedin' | 'whatsapp';
  news_item_id: number;
}

