import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/original";

function Browse({ initialSearch = "" }) {
  const [movies, setMovies] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(initialSearch);

  // Sinkronisasi props dari Navbar ke state lokal
  useEffect(() => {
    setLocalSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Logic Search vs Popular
        const endpoint = localSearch 
          ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${localSearch}`
          : `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
          
        const res = await fetch(endpoint);
        const data = await res.json();
        setMovies(data.results || []);

        // Featured cuma muncul kalau gak lagi search
        if (!localSearch) {
           const resTop = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);
           const dataTop = await resTop.json();
           if (dataTop.results?.length > 0) setFeatured(dataTop.results[0]);
        } else {
           setFeatured(null); // Hide hero saat search
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce 500ms biar gak spam API
    const timer = setTimeout(fetchData, 500);
    return () => clearTimeout(timer);
  }, [localSearch]);

  if (loading) return <div className="flex justify-center items-center h-screen"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

  return (
    <div className="min-h-screen pb-20">
      {/* --- HERO SECTION (Hanya muncul jika tidak sedang search) --- */}
      {featured && (
        <div className="relative h-[70vh] w-full overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${IMG_BASE}${featured.backdrop_path})` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-base-100/60 to-transparent"></div>
          
          <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-end pb-16">
            <span className="badge badge-warning mb-4 w-fit font-bold uppercase tracking-wider">Featured Movie</span>
            <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight max-w-4xl drop-shadow-lg">
              {featured.title}
            </h1>
            <div className="flex items-center gap-4 mb-6 text-sm md:text-base font-medium">
              <span className="text-yellow-400 flex items-center gap-1">⭐ {featured.vote_average.toFixed(1)}</span>
              <span>• {featured.release_date.split('-')[0]}</span>
              <span>• {featured.runtime || '120'} min</span>
            </div>
            <p className="max-w-2xl text-lg opacity-90 line-clamp-3 mb-8 leading-relaxed">
              {featured.overview}
            </p>
            <div className="flex gap-4">
              <button className="btn btn-primary btn-lg gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Watch Now
              </button>
              <button className="btn btn-outline btn-lg">+ My List</button>
            </div>
          </div>
        </div>
      )}

      {/* --- TRENDING / SEARCH RESULTS SECTION --- */}
      <div className="container mx-auto px-6 mt-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-primary rounded-full"></span> 
          {localSearch ? `Hasil Pencarian: "${localSearch}"` : "Trending Now"}
        </h2>
        
        {/* Container Scroll Horizontal */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <div key={movie.id} className="snap-start shrink-0 w-[200px]">
                <MovieCard movie={movie} />
              </div>
            ))
          ) : (
            <p className="text-center w-full opacity-60 py-10">Film tidak ditemukan 😢</p>
          )}
        </div>
      </div>

       {/* --- RECOMMENDED SECTION (Grid Biasa) --- */}
       {!localSearch && movies.length > 0 && (
         <div className="container mx-auto px-6 mt-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1 h-8 bg-secondary rounded-full"></span> Recommended For You
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.slice(0, 6).map((movie) => (
               <MovieCard key={`rec-${movie.id}`} movie={movie} compact />
            ))}
          </div>
        </div>
       )}
    </div>
  );
}

export default Browse;