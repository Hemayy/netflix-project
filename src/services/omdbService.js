import axios from 'axios';

const BASE_URL = 'https://www.omdbapi.com';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '29fb4f7d';

const api = axios.create({
  baseURL: BASE_URL,
  params: { apikey: API_KEY },
  timeout: 10000,
});

/**
 * Search movies by title
 * @param {string} query - Search term
 * @param {number} page - Page number (optional)
 * @returns {Promise<{ movies: array, total: string }>}
 */
export async function searchMovies(query, page = 1) {
  const { data } = await api.get('/', {
    params: { s: query, page },
  });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Failed to fetch movies');
  }
  return {
    movies: data.Search || [],
    total: data.totalResults || '0',
  };
}

/**
 * Get single movie details by IMDB ID
 * @param {string} id - IMDB id (e.g. tt0372784)
 * @returns {Promise<object>}
 */
export async function getMovieById(id) {
  const { data } = await api.get('/', { params: { i: id } });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }
  return data;
}
