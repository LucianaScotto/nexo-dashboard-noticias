import { Zap, TrendingUp } from 'lucide-react';
import { Article } from '../types/news';

interface TrendingSidebarProps {
  articles: Article[];
  onSelectTag: (tag: string) => void;
}

const TAGS = ['Innovación', 'Diseño', 'Planeta', 'Inteligencia Artificial', 'Economía'];

export const TrendingSidebar = ({ articles, onSelectTag }: TrendingSidebarProps) => {
  const trending = articles.slice(0, 3);

  return (
    <aside className="w-80 shrink-0 hidden xl:flex flex-col gap-5">
      <div className="rounded-2xl bg-[#D4F34A] text-neutral-950 p-5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-3">
          <span>Tu briefing diario</span>
          <Zap size={16} />
        </div>
        <h3 className="text-xl font-bold leading-tight mb-2">
          El mundo no se detiene. Tú puedes ir al día.
        </h3>
        <p className="text-xs text-neutral-800 mb-4">
          Las claves de hoy en una lectura rápida, sin perder lo importante.
        </p>
        {articles[0] && (
          <a
            href={articles[0].url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
          >
            <span>Leer titular principal</span>
            <span>→</span>
          </a>
        )}
      </div>

      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141820] p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-sm text-neutral-900 dark:text-white">En tendencia</h4>
          <TrendingUp size={16} className="text-[#9ab81d] dark:text-[#D4F34A]" />
        </div>
        <div className="space-y-4">
          {trending.map((item, idx) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 group"
            >
              <span className="text-lg font-bold text-neutral-300 dark:text-neutral-600">
                0{idx + 1}
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                  {item.source.name}
                </p>
                <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2 group-hover:underline">
                  {item.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141820] p-5">
        <h4 className="font-bold text-sm text-neutral-900 dark:text-white mb-3">
          Siguiendo tus intereses
        </h4>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => onSelectTag(tag)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-[#D4F34A] hover:text-neutral-950 transition-colors cursor-pointer"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
