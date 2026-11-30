import { useState, useEffect } from 'react';
import { Article } from '../types/news';

const STORAGE_KEY = 'nexo_saved_articles';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (article: Article) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.url === article.url);
      if (exists) {
        return prev.filter((item) => item.url !== article.url);
      }
      return [article, ...prev];
    });
  };

  const isFavorite = (url: string) => {
    return favorites.some((item) => item.url === url);
  };

  return { favorites, toggleFavorite, isFavorite };
};