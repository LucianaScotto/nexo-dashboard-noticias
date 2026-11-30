import axios from 'axios';
import { Article, NewsFilters } from '../types/news';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const IS_DEV = import.meta.env.DEV;

const CATEGORY_MAP: Record<string, string> = {
  tecnologia: 'technology',
  deportes: 'sports',
  politica: 'general',
  economia: 'business',
  ciencia: 'science',
  cultura: 'entertainment',
};

export const fetchNews = async (filters: NewsFilters = {}): Promise<Article[]> => {
  const { category, q, source, from, sortBy = 'publishedAt' } = filters;

  const isSearchOrFilter = Boolean(q || from || source);
  const endpoint = isSearchOrFilter ? 'everything' : 'top-headlines';

  const params: Record<string, string> = isSearchOrFilter
    ? {
        language: 'es',
        sortBy,
        pageSize: '20',
        q: q || (category && category !== 'todas' ? category : 'actualidad OR tecnología OR mundo'),
      }
    : {
        country: 'us',
        pageSize: '20',
      };

  if (isSearchOrFilter) {
    if (from) params.from = from;
    if (source) params.sources = source;
  } else if (category && CATEGORY_MAP[category]) {
    params.category = CATEGORY_MAP[category];
  }

  if (IS_DEV) {
    const { data } = await axios.get(`https://newsapi.org/v2/${endpoint}`, {
      params,
      headers: { 'X-Api-Key': API_KEY },
    });
    return filterValidArticles(data.articles);
  }

  const { data } = await axios.get('/api/news', {
    params: { endpoint, ...params },
  });
  return filterValidArticles(data.articles);
};

const filterValidArticles = (articles: Article[] = []): Article[] => {
  return articles.filter(
    (article) => article.title && article.title !== '[Removed]' && article.url
  );
};