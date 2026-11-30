export interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsFilters {
  category?: string;
  q?: string;
  source?: string;
  from?: string;
  sortBy?: 'publishedAt' | 'relevancy' | 'popularity';
}