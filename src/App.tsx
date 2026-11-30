import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import { Search, Calendar, Filter, Loader2, AlertCircle } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { NewsCard } from './components/NewsCard';
import { TrendingSidebar } from './components/TrendingSidebar';
import { fetchNews } from './services/newsApi';
import { useFavorites } from './hooks/useFavorites';
import { Article } from './types/news';

const CATEGORY_TITLES: Record<string, string> = {
  tecnologia: 'Tecnología',
  deportes: 'Deportes',
  politica: 'Política',
  economia: 'Economía',
  ciencia: 'Ciencia',
  cultura: 'Cultura',
};

const QUICK_PILLS = [
  { label: 'Para ti', path: '/' },
  { label: 'Todas', path: '/explorar' },
  { label: 'Tecnología', path: '/categoria/tecnologia' },
  { label: 'Deportes', path: '/categoria/deportes' },
  { label: 'Política', path: '/categoria/politica' },
  { label: 'Economía', path: '/categoria/economia' },
  { label: 'Ciencia', path: '/categoria/ciencia' },
];

function DashboardView({ mode }: { mode: 'home' | 'explore' | 'category' | 'saved' }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Estados de filtros
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [sortBy, setSortBy] = useState<'publishedAt' | 'relevancy' | 'popularity'>('publishedAt');

  // Tema oscuro/claro persistente
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('nexo_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('nexo_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nexo_theme', 'light');
    }
  }, [darkMode]);

  // Carga de noticias desde NewsAPI cuando cambian ruta o filtros
  useEffect(() => {
    if (mode === 'saved') return;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchNews({
          category: mode === 'category' ? slug : undefined,
          q: searchQuery.trim() || undefined,
          from: selectedDate || undefined,
          sortBy,
        });
        setArticles(data);
      } catch (err: any) {
        setError(
          err?.response?.data?.message ||
            'No se pudieron cargar las noticias. Verifica tu VITE_NEWS_API_KEY en el archivo .env.'
        );
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [mode, slug, searchQuery, selectedDate, sortBy]);

  // Listado activo (Guardadas vs API) + filtro local por fuente
  const displayedArticles = useMemo(() => {
    const baseList = mode === 'saved' ? favorites : articles;
    if (!selectedSource) return baseList;
    return baseList.filter((art) => art.source.name === selectedSource);
  }, [mode, favorites, articles, selectedSource]);

  // Fuentes disponibles dinámicamente según los resultados cargados
  const availableSources = useMemo(() => {
    const baseList = mode === 'saved' ? favorites : articles;
    return Array.from(new Set(baseList.map((a) => a.source.name))).sort();
  }, [mode, favorites, articles]);

  // Título dinámico de cabecera
  const pageTitle = useMemo(() => {
    if (mode === 'saved') return 'Tus noticias guardadas.';
    if (mode === 'explore') return 'Explora toda la actualidad.';
    if (mode === 'category' && slug) return `${CATEGORY_TITLES[slug] || slug}.`;
    return 'Tu mundo, en contexto.';
  }, [mode, slug]);

  const todayLabel = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const featuredArticle = displayedArticles[0];
  const restArticles = displayedArticles.slice(1);

  return (
    <div className="min-h-screen flex bg-[#F4F5F7] dark:bg-[#0B0E13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <Sidebar
        savedCount={favorites.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Barra superior de búsqueda */}
        <header className="border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 flex items-center justify-between gap-4 bg-white/70 dark:bg-[#0D1015]/80 backdrop-blur-md sticky top-0 z-10">
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar noticias, temas o palabras clave..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-neutral-100 dark:bg-[#141820] border border-transparent focus:border-[#D4F34A] outline-none text-neutral-900 dark:text-white placeholder:text-neutral-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs text-neutral-500 dark:text-neutral-400">
              • Edición del día
            </span>
          </div>
        </header>

        {/* Contenido principal + Columna derecha */}
        <div className="flex-1 p-6 lg:p-8 flex gap-8 max-w-[1440px] w-full mx-auto">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-neutral-400 mb-1">
              {todayLabel}
            </p>
            <h2 className="text-3xl font-bold tracking-tight mb-1">{pageTitle}</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
              Las historias que importan, elegidas para ti.
            </p>

            {/* Pills rápidas de navegación */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
              {QUICK_PILLS.map((pill) => {
                const active =
                  (pill.path === '/' && mode === 'home') ||
                  (pill.path === '/explorar' && mode === 'explore') ||
                  pill.path === `/categoria/${slug}`;
                return (
                  <button
                    key={pill.path}
                    onClick={() => navigate(pill.path)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D4F34A] text-neutral-950 font-semibold'
                        : 'bg-white dark:bg-[#141820] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Barra de filtros: Fuente,Fecha y Orden */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
               <div className="flex flex-wrap items-center gap-2.5">
                 <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#141820] border border-neutral-200 dark:border-neutral-800 text-xs"> 
                  <Filter size={14} className="text-neutral-400" /> 
                  <select value={selectedSource} onChange={(e) => setSelectedSource(e.target.value)} className="bg-transparent outline-none text-neutral-700 dark:text-neutral-200 cursor-pointer" >
                     <option value="" className="dark:bg-[#141820]">Todas las fuentes</option> 
                     {availableSources.map((src) => ( <option key={src} value={src} className="dark:bg-[#141820]"> {src} </option> ))} </select> 
                     </div> {mode !== 'saved' && ( <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#141820] border border-neutral-200 dark:border-neutral-800 text-xs"> 
                      <Calendar size={14} className="text-neutral-400" /> 
                      <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="bg-transparent outline-none text-neutral-700 dark:text-neutral-200" /> </div> )}
                       </div> {mode !== 'saved' && ( <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#141820] border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-700 dark:text-neutral-200 outline-none cursor-pointer" >
                         <option value="publishedAt" className="dark:bg-[#141820]">Ordenar: Más recientes</option> <option value="relevancy" className="dark:bg-[#141820]">Ordenar: Relevancia</option> <option value="popularity" className="dark:bg-[#141820]">Ordenar: Popularidad</option> </select> )} 
                         </div> {/* Estados de carga, error y listado */} {loading ? ( <div className="flex flex-col items-center justify-center py-20 text-neutral-400"> 
                          <Loader2 size={32} className="animate-spin text-[#D4F34A] mb-3" /> 
                          <p className="text-sm">Cargando noticias actualizadas...</p> </div> ) 
                          : error ? ( <div className="p-5 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400 flex items-center gap-3 text-sm"> 
                          <AlertCircle size={20} className="shrink-0" />
                           <p>{error}</p> </div> ) : displayedArticles.length === 0 ? ( <div className="text-center py-20 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800">
                             <p className="text-neutral-500 dark:text-neutral-400 text-sm"> {mode === 'saved' ? 'Aún no tienes noticias guardadas. Pulsa el icono de marcador en cualquier noticia para guardarla.' : 'No se encontraron noticias con los filtros seleccionados.'} </p> </div> ) 
                             : ( <div className="space-y-8"> {/* En portada */} {featuredArticle && ( <section> <div className="flex items-center justify-between mb-3">
                               <h3 className="font-bold text-base">En portada</h3> 
                               <span className="text-[10px] uppercase tracking-widest text-neutral-400"> Selección para ti </span> </div> <NewsCard article={featuredArticle} isSaved={isFavorite(featuredArticle.url)} onToggleSave={toggleFavorite} featured /> </section> )} {/* Más para descubrir */} 
                               {restArticles.length > 0 && ( <section> 
                                <h3 className="font-bold text-base mb-3">Más para descubrir</h3> 
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5"> {restArticles.map((article) => ( <NewsCard key={article.url} article={article} isSaved={isFavorite(article.url)} onToggleSave={toggleFavorite} /> ))} </div> </section> )} </div> )} </div> {/* Barra lateral derecha */}
                                 <TrendingSidebar articles={articles} onSelectTag={(tag) => setSearchQuery(tag)} /> </div> </main> </div> ); } 
                                 export function App() { return ( 
                                 <BrowserRouter>
                                  <Routes> 
                                    <Route path="/" element={<DashboardView mode="home" />} /> <Route path="/explorar" element={<DashboardView mode="explore" />} />
                                     <Route path="/guardadas" element={<DashboardView mode="saved" />} /> <Route path="/categoria/:slug" element={<DashboardView mode="category" />} />
                                      </Routes> </BrowserRouter> ); } 
                                      export default App;  
 
