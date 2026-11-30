import { NavLink } from 'react-router-dom';
import { Home, Compass, Bookmark, Cpu, Trophy, Landmark, TrendingUp, FlaskConical, LayoutGrid, Sun, Moon } from 'lucide-react';

interface SidebarProps {
  savedCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const CATEGORIES = [
  { name: 'Tecnología', slug: 'tecnologia', icon: Cpu },
  { name: 'Deportes', slug: 'deportes', icon: Trophy },
  { name: 'Política', slug: 'politica', icon: Landmark },
  { name: 'Economía', slug: 'economia', icon: TrendingUp },
  { name: 'Ciencia', slug: 'ciencia', icon: FlaskConical },
  { name: 'Cultura', slug: 'cultura', icon: LayoutGrid },
];

export const Sidebar = ({ savedCount, darkMode, onToggleDarkMode }: SidebarProps) => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#D4F34A] text-neutral-950 font-semibold'
        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60'
    }`;

  return (
    <aside className="w-64 shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0D1015] flex flex-col justify-between p-4 h-screen sticky top-0 overflow-y-auto">
      <div>
        <div className="px-2 mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-1.5">
            nexo <span className="text-[#D4F34A]">*</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-0.5">
            Tu dosis de contexto
          </p>
        </div>

        <nav className="space-y-1 mb-5">
          <NavLink to="/" end className={linkClass}>
            <span className="flex items-center gap-3"><Home size={18} /> Para ti</span>
          </NavLink>
          <NavLink to="/explorar" className={linkClass}>
            <span className="flex items-center gap-3"><Compass size={18} /> Explorar</span>
          </NavLink>
          <NavLink to="/guardadas" className={linkClass}>
            <span className="flex items-center gap-3"><Bookmark size={18} /> Guardadas</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
              {savedCount}
            </span>
          </NavLink>
        </nav>

        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
          Categorías
        </p>
        <nav className="space-y-1">
          {CATEGORIES.map(({ name, slug, icon: Icon }) => (
            <NavLink key={slug} to={`/categoria/${slug}`} className={linkClass}>
              <span className="flex items-center gap-3"><Icon size={18} /> {name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={onToggleDarkMode}
        className="mt-4 flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141820] text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:border-neutral-400 transition-colors cursor-pointer"
      >
        <span>{darkMode ? 'Modo claro' : 'Modo oscuro'}</span>
        {darkMode ? <Sun size={16} className="text-[#D4F34A]" /> : <Moon size={16} />}
      </button>
    </aside>
  );
};