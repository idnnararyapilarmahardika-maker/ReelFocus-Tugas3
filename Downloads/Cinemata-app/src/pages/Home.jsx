import { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { getPopularMovies, searchMovies } from '../utils/api';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Ref buat nyimpen searchQuery terbaru tanpa bikin re-render
  const searchQueryRef = useRef(searchQuery);
  useEffect(() => {
    searchQueryRef.current = searchQuery;
  }, [searchQuery]);

  // Fungsi fetch utama (TIDAK PERLU useCallback lagi)
  const fetchMovies = async (page, isLoadMore = false) => {
    try {
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Pakai ref biar dapet value terbaru tanpa dependency
      const currentQuery = searchQueryRef.current;
      const fetchFunction = currentQuery ? searchMovies : getPopularMovies;
      const data = await fetchFunction(currentQuery || undefined, page);

      if (data && data.results) {
        setTotalPages(data.total_pages);
        
        // Logic append yang bener
        setMovies(prev => {
          if (isLoadMore) {
            return [...prev, ...data.results];
          }
          return data.results;
        });
      } else {
        setMovies([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data.');
    } finally {
      setLoading(false);
      setIsLoadingMore(false);
    }
  };

  // Effect: Fetch data saat page berubah
  // Dependency CUMA currentPage -> Gak akan trigger ulang pas searchQuery berubah
  useEffect(() => {
    fetchMovies(currentPage, currentPage > 1);
  }, [currentPage]); 

  // Handler search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); 
    setMovies([]);     
  };

  // Handler Load More
  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar onSearch={handleSearch} />
      
      <main className="container mx-auto px-4 py-8">
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            {searchQuery ? `Hasil: "${searchQuery}"` : 'Trending Now'}
          </h2>

          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            </div>
          )}

          {error && !loading && (
            <div className="text-center text-red-400 p-8 bg-slate-900/50 rounded-xl">{error}</div>
          )}

          {!loading && !error && movies.length === 0 && (
            <div className="text-center text-slate-500 p-12">Tidak ada film ditemukan.</div>
          )}

          {!loading && !error && movies.length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                {movies.map((movie) => (
                  <MovieCard key={`${movie.id}-${movie.release_date}`} movie={movie} />
                ))}
              </div>

              {currentPage < totalPages && (
                <div className="flex justify-center mt-12">
                  <button
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                    className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-700 text-white font-semibold rounded-full transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    {isLoadingMore ? 'Memuat...' : 'Muat Lebih Banyak'}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default Home;