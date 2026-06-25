import useWatchlistStore from "../store/useWatchlistStore";
import { Link } from "react-router-dom";

function Watchlist() {
  const { movies, remove } = useWatchlistStore();

  if (movies.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center min-h-screen flex flex-col items-center justify-center">
        <div className="text-6xl mb-4"></div>
        <h2 className="text-2xl font-bold mb-2">Watchlist Masih Kosong</h2>
        <p className="opacity-60 mb-6">Yuk mulai tambahin film favoritmu!</p>
        <Link to="/" className="btn btn-primary">Jelajahi Film</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
         Watchlist Saya <span className="badge badge-primary">{movies.length}</span>
      </h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="card bg-base-200 shadow-xl group">
            <figure className="relative overflow-hidden">
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform"
              />
            </figure>
            <div className="card-body p-4">
              <h2 className="card-title text-sm line-clamp-2">{movie.title}</h2>
              <button
                onClick={() => remove(movie.id)}
                className="btn btn-error btn-sm mt-2 w-full"
              >
                ✕ Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Watchlist;