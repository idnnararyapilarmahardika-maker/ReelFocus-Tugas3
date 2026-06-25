import useWatchlistStore from "../store/useWatchlistStore";

function WatchlistButton({ movie }) {
  const { add, remove, has } = useWatchlistStore();
  const inWatchlist = has(movie.id);

  return (
    <button
      onClick={() => (inWatchlist ? remove(movie.id) : add(movie))}
      className={`btn btn-sm w-full ${
        inWatchlist ? "btn-error" : "btn-outline btn-primary"
      }`}
    >
      {inWatchlist ? "✓ Hapus dari Watchlist" : "+ Tambah ke Watchlist"}
    </button>
  );
}

export default WatchlistButton;