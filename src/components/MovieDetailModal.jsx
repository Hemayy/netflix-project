import { useEffect, useState } from 'react';
import { getMovieById } from '../services/omdbService';

/**
 * Modal showing full movie details from OMDb by IMDB ID.
 */
export default function MovieDetailModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!imdbID) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    getMovieById(imdbID)
      .then((data) => {
        if (!cancelled) setMovie(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load details');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [imdbID]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-netflix-dark border border-gray-700 rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {loading && (
          <div className="p-12 flex justify-center">
            <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {error && (
          <div className="p-6 text-red-400 text-center">{error}</div>
        )}
        {movie && !loading && (
          <>
            <div className="relative">
              {movie.Poster && movie.Poster !== 'N/A' ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full aspect-video object-cover rounded-t-xl"
                />
              ) : (
                <div className="w-full aspect-video bg-gray-800 rounded-t-xl flex items-center justify-center text-gray-500">
                  No poster
                </div>
              )}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <h2 id="modal-title" className="text-2xl font-bold text-white mb-2">
                {movie.Title}
              </h2>
              <div className="flex flex-wrap gap-2 text-sm text-gray-400 mb-4">
                <span>{movie.Year}</span>
                <span>•</span>
                <span className="capitalize">{movie.Type}</span>
                {movie.Rated && movie.Rated !== 'N/A' && (
                  <>
                    <span>•</span>
                    <span>{movie.Rated}</span>
                  </>
                )}
                {movie.Runtime && movie.Runtime !== 'N/A' && (
                  <>
                    <span>•</span>
                    <span>{movie.Runtime}</span>
                  </>
                )}
              </div>
              {movie.Plot && movie.Plot !== 'N/A' && (
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{movie.Plot}</p>
              )}
              {movie.Genre && movie.Genre !== 'N/A' && (
                <p className="text-sm text-gray-400">
                  <span className="text-gray-500">Genre:</span> {movie.Genre}
                </p>
              )}
              {movie.Director && movie.Director !== 'N/A' && (
                <p className="text-sm text-gray-400 mt-1">
                  <span className="text-gray-500">Director:</span> {movie.Director}
                </p>
              )}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <p className="text-sm text-gray-400 mt-1">
                  <span className="text-gray-500">Cast:</span> {movie.Actors}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
