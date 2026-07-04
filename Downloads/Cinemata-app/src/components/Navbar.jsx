import { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link untuk navigasi tanpa reload

const Navbar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    // Kirim query ke Home setiap kali user ngetik
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-emerald-400 tracking-tighter hover:opacity-80 transition-opacity">
          CINEMATA
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={handleInputChange}
              className="w-full bg-slate-800 text-slate-200 rounded-full py-2 pl-10 pr-4 
                         focus:outline-none focus:ring-2 focus:ring-emerald-500/50 
                         placeholder-slate-500 transition-all"
            />
            {/* Search Icon SVG */}
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Navigation Links - Menggunakan Link dari React Router */}
        <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
          <Link to="/watchlist" className="hover:text-emerald-400 transition-colors">Watchlist</Link>
          
          {/* Tombol Login (Placeholder) */}
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full transition-colors shadow-lg shadow-emerald-500/20">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;