import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieCardSkeleton from '../components/MovieCardSkeleton';
import MovieDetailModal from '../components/MovieDetailModal';
import { searchMovies } from '../services/omdbService';

const DEFAULT_SEARCH = 'Avengers';
const DEBOUNCE_MS = 400;

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debouncedValue;
}

export default function Dashboard() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const debouncedQuery = useDebounce(query || DEFAULT_SEARCH, DEBOUNCE_MS);

  const fetchMovies = useCallback(async (searchTerm) => {
    setLoading(true);
    setError(null);
    try {
      const { movies: list } = await searchMovies(searchTerm);
      setMovies(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.message || 'Failed to load movies.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies(debouncedQuery);
  }, [debouncedQuery, fetchMovies]);

  const searchSlot = (
    <input
      type="search"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-600 focus:border-netflix-red focus:ring-1 focus:ring-netflix-red outline-none transition"
      aria-label="Search movies"
    />
  );

  return (
    <div className="min-h-screen bg-netflix-dark">
      <Navbar searchSlot={searchSlot} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-xl font-semibold text-white mb-4">
          {query ? `Results for "${query}"` : 'Popular picks'}
        </h2>

        {error && (
          <div className="mb-4 p-4 rounded bg-red-500/20 text-red-400 border border-red-500/50">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <p className="text-gray-400 py-12 text-center">No movies found. Try another search.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={(m) => setSelectedMovie(m)}
              />
            ))}
          </div>
        )}
      </main>

      {selectedMovie?.imdbID && (
        <MovieDetailModal
          imdbID={selectedMovie.imdbID}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
