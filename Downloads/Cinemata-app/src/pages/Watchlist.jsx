import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { useWatchlist } from '../context/WatchlistContext';

const Watchlist = () => {
  const { watchlist } = useWatchlist();

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
             My Watchlist ({watchlist.length})
          </h2>

          {watchlist.length === 0 ? (
            <div className="text-center text-slate-500 p-12 bg-slate-900/30 rounded-xl">
              <p className="text-lg mb-2">Belum ada film di watchlist kamu.</p>
              <p className="text-sm">Klik ikon ❤️ pada film favoritmu untuk menambahkannya di sini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {watchlist.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Watchlist;