const BASE_URL = 'https://api.themoviedb.org/3';
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${TOKEN}`
  }
};

export const getPopularMovies = async (page = 1) => {
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?page=${page}`, options);
    if (!res.ok) throw new Error('Failed to fetch movies');
    const data = await res.json();
    // Return objek lengkap biar Home bisa tau total_pages
    return {
      results: data.results || [],
      total_pages: data.total_pages || 1,
      page: data.page || 1
    };
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return { results: [], total_pages: 1, page: 1 };
  }
};

export const searchMovies = async (query, page = 1) => {
  if (!query || query.trim() === '') return { results: [], total_pages: 1, page: 1 };
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}&include_adult=false`,
      options
    );
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();
    return {
      results: data.results || [],
      total_pages: data.total_pages || 1,
      page: data.page || 1
    };
  } catch (error) {
    console.error('Error searching movies:', error);
    return { results: [], total_pages: 1, page: 1 };
  }
};

export const getMovieDetail = async (id) => {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${id}?append_to_response=credits&language=id-ID`,
      options
    );
    if (!res.ok) throw new Error('Failed to fetch movie details');
    return await res.json();
  } catch (error) {
    console.error('Error fetching movie detail:', error);
    return null;
  }
};