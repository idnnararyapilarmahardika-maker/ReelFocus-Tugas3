import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import WatchlistButton from "../components/WatchlistButton";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error("Gagal ambil detail:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]); // ← Ini yang bikin "fetch ulang" saat pindah movie

  if (loading) return <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg"></span></div>;
  if (!movie) return <div className="text-center py-20">Film tidak ditemukan 😢</div>;

  return (
    <div className="container mx-auto p-6 max-w-5xl min-h-screen">
      <Link to="/" className="btn btn-ghost btn-sm mb-6">← Kembali ke Browse</Link>
      
      <div className="flex flex-col md:flex-row gap-8 bg-base-200 p-6 rounded-box shadow-xl">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-80 rounded-lg shadow-2xl object-cover"
        />
        
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center gap-4 text-sm opacity-70 mb-4">
            <span className="badge badge-secondary text-lg">⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>️ {movie.runtime} menit</span>
            <span>📅 {movie.release_date}</span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres?.map((g) => (
              <span key={g.id} className="badge badge-outline badge-primary">{g.name}</span>
            ))}
          </div>
          
          <p className="leading-relaxed mb-8 text-lg">{movie.overview}</p>
          
          <WatchlistButton movie={movie} />
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;