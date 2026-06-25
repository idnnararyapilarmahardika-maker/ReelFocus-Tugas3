import { Link } from "react-router-dom";
import WatchlistButton from "./WatchlistButton";

function MovieCard({ movie, compact = false }) {
  // Kalau compact, tampilannya lebih kecil & simpel
  if (compact) {
    return (
      <div className="group relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
        <Link to={`/movie/${movie.id}`}>
          <img
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
             <h3 className="text-xs font-bold truncate">{movie.title}</h3>
             <p className="text-[10px] text-yellow-400">⭐ {movie.vote_average?.toFixed(1)}</p>
          </div>
        </Link>
      </div>
    );
  }

  // Tampilan Normal (untuk Horizontal Scroll)
  return (
    <div className="group flex flex-col gap-2">
      <Link to={`/movie/${movie.id}`} className="block relative rounded-xl overflow-hidden shadow-xl aspect-[2/3]">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
        />
        {/* Rating Badge di Pojok Kanan Atas */}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-yellow-400 flex items-center gap-1">
           ⭐ {movie.vote_average?.toFixed(1)}
        </div>
      </Link>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-sm line-clamp-1 group-hover:text-primary transition-colors">{movie.title}</h3>
          <p className="text-xs opacity-60">{movie.release_date?.split('-')[0]}</p>
        </div>
        {/* Tombol Watchlist Kecil */}
        <button 
          onClick={(e) => { e.preventDefault(); /* Logic add/remove bisa ditaruh sini atau di komponen terpisah */ }}
          className="btn btn-circle btn-ghost btn-xs"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default MovieCard;