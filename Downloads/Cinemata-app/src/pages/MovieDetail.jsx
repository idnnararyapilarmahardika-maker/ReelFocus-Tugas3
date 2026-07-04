import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getMovieDetail } from '../utils/api';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const data = await getMovieDetail(id);
        setMovie(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
    </div>
  );

  if (!movie) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      Film tidak ditemukan
    </div>
  );

  const releaseYear = movie.release_date?.split('-')[0] || 'N/A';
  const topCast = movie.credits?.cast?.slice(0, 5) || [];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors mb-6"
        >
          ← Kembali ke Beranda
        </button>
      </div>

      {/* Hero Backdrop */}
      <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-end w-full">
            {/* Poster */}
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-48 md:w-64 rounded-xl shadow-2xl border-4 border-slate-800 hidden md:block"
            />

            {/* Info Utama */}
            <div className="flex-1 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-slate-300 mb-4">
                <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-bold">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </span>
                <span>{releaseYear}</span>
                <span>•</span>
                <span>{movie.runtime} menit</span>
                <span>•</span>
                <span>{movie.genres?.map(g => g.name).join(', ')}</span>
              </div>
              <p className="text-lg text-slate-200 max-w-3xl leading-relaxed">
                {movie.overview || 'Sinopsis tidak tersedia.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      {topCast.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h3 className="text-2xl font-bold mb-6">Pemeran Utama</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {topCast.map((actor) => (
              <div key={actor.id} className="bg-slate-900 rounded-lg p-3 text-center hover:bg-slate-800 transition-colors">
                <div className="aspect-square rounded-full overflow-hidden mb-3 mx-auto w-24 h-24 bg-slate-800">
                  {actor.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                      alt={actor.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">No Photo</div>
                  )}
                </div>
                <p className="font-semibold text-sm truncate">{actor.name}</p>
                <p className="text-xs text-slate-500 truncate">{actor.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MovieDetail;