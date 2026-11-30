import { Bookmark, ExternalLink } from 'lucide-react';
import { Article } from '../types/news';

interface NewsCardProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (article: Article) => void;
  featured?: boolean;
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80';

export const NewsCard = ({ article, isSaved, onToggleSave, featured = false }: NewsCardProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
  });

  if (featured) {
    return (
      <article className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 h-80 group">
        <img
          src={article.urlToImage || FALLBACK_IMAGE}
          alt={article.title}
          onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

        <button
          onClick={() => onToggleSave(article)}
          title={isSaved ? 'Quitar de guardadas' : 'Guardar noticia'}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/50 backdrop-blur-md text-white hover:bg-black/80 transition-colors cursor-pointer"
        >
          <Bookmark size={18} className={isSaved ? 'fill-[#D4F34A] text-[#D4F34A]' : ''} />
        </button>

        <div className="absolute bottom-0 p-6 text-white">
          <span className="inline-block px-2.5 py-1 rounded-md bg-[#D4F34A] text-neutral-950 text-[11px] font-bold uppercase tracking-wider mb-3">
            {article.source.name}
          </span>
          <a href={article.url} target="_blank" rel="noreferrer" className="block group-hover:underline">
            <h3 className="text-2xl font-bold leading-snug line-clamp-2">{article.title}</h3>
          </a>
          {article.description && (
            <p className="text-sm text-neutral-300 line-clamp-2 mt-2 max-w-2xl">{article.description}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-neutral-400 mt-3">
            <span>{article.source.name}</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141820] flex flex-col justify-between group">
      <div>
        <div className="relative h-44 overflow-hidden">
          <img
            src={article.urlToImage || FALLBACK_IMAGE}
            alt={article.title}
            onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button
            onClick={() => onToggleSave(article)}
            title={isSaved ? 'Quitar de guardadas' : 'Guardar noticia'}
            className="absolute top-3 right-3 p-2 rounded-lg bg-black/55 backdrop-blur-md text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <Bookmark size={16} className={isSaved ? 'fill-[#D4F34A] text-[#D4F34A]' : ''} />
          </button>
        </div>

        <div className="p-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            {article.source.name}
          </span>
          <a href={article.url} target="_blank" rel="noreferrer" className="block mt-1.5">
            <h3 className="font-bold text-base text-neutral-900 dark:text-white line-clamp-2 group-hover:text-[#9ab81d] dark:group-hover:text-[#D4F34A] transition-colors">
              {article.title}
            </h3>
          </a>
        </div>
      </div>

      <div className="px-4 pb-4 flex items-center justify-between text-xs text-neutral-400">
        <span>{formattedDate}</span>
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white"
        >
          Leer <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
};