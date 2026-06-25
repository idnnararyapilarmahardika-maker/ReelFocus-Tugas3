import { Link } from "react-router-dom";
import { useState } from "react";
import useWatchlistStore from "../store/useWatchlistStore";

function Navbar({ onSearch }) {
  // Ambil jumlah film di watchlist
  const count = useWatchlistStore((state) => state.movies.length);
  
  // State buat input search
  const [query, setQuery] = useState("");

  // Fungsi handle ketik di search bar
  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    // Kirim data ke parent (App.jsx) kalau props onSearch ada
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <nav className="navbar bg-base-100/95 backdrop-blur shadow-md px-6 sticky top-0 z-50 border-b border-white/5">
      {/* Logo / Brand */}
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary gap-2 normal-case">
          🎬 RealFocus
        </Link>
      </div>
      
      {/* Search Bar (Hidden di mobile, muncul di tablet/desktop) */}
      <div className="flex-none hidden md:block mx-4 w-full max-w-md">
        <div className="form-control w-full">
          <input 
            type="text" 
            placeholder="Cari film..." 
            className="input input-bordered input-sm w-full bg-base-200/50 focus:bg-base-100 transition-all placeholder-opacity-50"
            value={query}
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* Menu Navigasi */}
      <div className="flex-none gap-2">
        <Link to="/" className="btn btn-ghost btn-sm">Browse</Link>
        <Link to="/watchlist" className="btn btn-ghost btn-sm">
          Watchlist
          {count > 0 && (
            <span className="badge badge-primary badge-sm ml-1">{count}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;