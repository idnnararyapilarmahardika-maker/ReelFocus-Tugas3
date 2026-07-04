import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext'; 

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { toggleWatchlist, isInWatchlist } = useWatchlist();

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750/1e293b/475569?text=No+Poster';

  const isFavorite = isInWatchlist(movie.id);

  const handleToggleWatchlist = (e) => {
    e.stopPropagation(); // Mencegah navigasi ke detail page saat klik hati
    toggleWatchlist(movie);
  };

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="group relative bg-slate-800 rounded-xl overflow-hidden shadow-lg
                 hover:shadow-emerald-500/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Poster */}
      <div className="aspect-[2/3] overflow-hidden relative">
        <img
          src={imageUrl}
          alt={movie.title || 'Movie Poster'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-yellow-400
                        text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm z-10">
          {movie.vote_average?.toFixed(1) || 'N/A'}
        </div>

        {/* Watchlist Button */}
        <button
          onClick={handleToggleWatchlist}
          className={`absolute top-2 left-2 p-2 rounded-full backdrop-blur-sm transition-all z-10
            ${isFavorite 
              ? 'bg-red-500/90 text-white scale-110' 
              : 'bg-black/50 text-slate-300 hover:bg-red-500/80 hover:text-white'}`}
          aria-label={isFavorite ? 'Hapus dari Watchlist' : 'Tambah ke Watchlist'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-white line-clamp-1 mb-1 group-hover:text-emerald-400 transition-colors">
          {movie.title || 'Unknown Title'}
        </h3>
        <p className="text-xs text-slate-400 flex justify-between">
          <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
          <span className="text-slate-500">•</span>
          <span>Movie</span>
        </p>
      </div>
    </div>
  );
};

export default MovieCard;