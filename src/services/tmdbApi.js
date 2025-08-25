const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

// Configuration par défaut pour les images
export const IMAGE_SIZES = {
  poster: 'w500',
  backdrop: 'w1280',
  profile: 'w185'
};

// Fonction utilitaire pour construire l'URL des images
export const getImageUrl = (path, size = IMAGE_SIZES.poster) => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Fonction utilitaire pour faire les appels API
const fetchFromTMDB = async (endpoint, params = {}) => {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY);
  url.searchParams.append('language', 'fr-FR');
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur API TMDb:', error);
    throw error;
  }
};

// Rechercher des films
export const searchMovies = async (query, page = 1) => {
  return fetchFromTMDB('/search/movie', { query, page });
};

// Obtenir les films populaires
export const getPopularMovies = async (page = 1) => {
  return fetchFromTMDB('/movie/popular', { page });
};

// Obtenir les films par genre
export const getMoviesByGenre = async (genreId, page = 1) => {
  return fetchFromTMDB('/discover/movie', { 
    with_genres: genreId, 
    page,
    sort_by: 'popularity.desc'
  });
};

// Obtenir les détails d'un film
export const getMovieDetails = async (movieId) => {
  return fetchFromTMDB(`/movie/${movieId}`, { 
    append_to_response: 'credits,reviews'
  });
};

// Obtenir la liste des genres
export const getGenres = async () => {
  return fetchFromTMDB('/genre/movie/list');
};

// Obtenir les avis d'un film
export const getMovieReviews = async (movieId, page = 1) => {
  return fetchFromTMDB(`/movie/${movieId}/reviews`, { page });
};
