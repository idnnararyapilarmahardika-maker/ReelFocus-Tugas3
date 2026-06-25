import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useWatchlistStore = create(
  persist(
    (set, get) => ({
      movies: [], // Daftar film di watchlist

      // Fungsi nambah film (cek dulu biar gak duplikat)
      add: (movie) => {
        const exists = get().movies.some((m) => m.id === movie.id);
        if (!exists) {
          set((state) => ({ movies: [...state.movies, movie] }));
        }
      },

      // Fungsi hapus film berdasarkan ID
      remove: (id) => {
        set((state) => ({
          movies: state.movies.filter((m) => m.id !== id),
        }));
      },

      // Fungsi cek apakah film udah ada di watchlist
      has: (id) => {
        return get().movies.some((m) => m.id === id);
      },
    }),
    {
      name: "sinemata-watchlist-storage", // Nama key di Local Storage
      storage: createJSONStorage(() => localStorage), // Pakai browser storage
    }
  )
);

export default useWatchlistStore;