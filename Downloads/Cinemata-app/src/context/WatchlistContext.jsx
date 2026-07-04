import { createContext, useContext, useState, useEffect } from 'react';

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  // Load dari LocalStorage saat app pertama kali jalan
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cinemata_watchlist');
      if (stored) setWatchlist(JSON.parse(stored));
    } catch (err) {
      console.error('Failed to load watchlist:', err);
    }
  }, []);

  // Simpan ke LocalStorage setiap kali watchlist berubah
  useEffect(() => {
    try {
      localStorage.setItem('cinemata_watchlist', JSON.stringify(watchlist));
    } catch (err) {
      console.error('Failed to save watchlist:', err);
    }
  }, [watchlist]);

  const toggleWatchlist = (movie) => {
    setWatchlist(prev => {
      const exists = prev.find(m => m.id === movie.id);
      return exists 
        ? prev.filter(m => m.id !== movie.id) 
        : [...prev, movie];
    });
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some(m => m.id === movieId);
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, toggleWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

// Custom hook biar gampang dipake
export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error('useWatchlist must be used within WatchlistProvider');
  return context;
};