import { useState, useEffect } from 'react';
import { getMovieDetails, getImageUrl, IMAGE_SIZES } from '../services/tmdbApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const MovieDetailsPage = ({ movieId, onBack }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const movieData = await getMovieDetails(movieId);
        setMovie(movieData);
      } catch (err) {
        setError('Erreur lors du chargement des détails du film.');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  const handleRetry = () => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const movieData = await getMovieDetails(movieId);
        setMovie(movieData);
      } catch (err) {
        setError('Erreur lors du chargement des détails du film.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={onBack}
            className="mb-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
          >
            ← Retour
          </button>
          <ErrorMessage message={error} onRetry={handleRetry} />
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const {
    title,
    poster_path,
    backdrop_path,
    release_date,
    runtime,
    genres,
    overview,
    vote_average,
    vote_count,
    credits,
    reviews
  } = movie;

  const year = release_date ? new Date(release_date).getFullYear() : 'N/A';
  const rating = vote_average ? vote_average.toFixed(1) : 'N/A';
  const duration = runtime ? `${Math.floor(runtime / 60)}h ${runtime % 60}min` : 'N/A';

  const mainActors = credits?.cast?.slice(0, 8) || [];
  const movieReviews = reviews?.results?.slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: backdrop_path 
            ? `url(${getImageUrl(backdrop_path, IMAGE_SIZES.backdrop)})` 
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative container mx-auto px-4 py-8 h-full flex items-end">
          <button
            onClick={onBack}
            className="absolute top-8 left-4 px-4 py-2 bg-black bg-opacity-50 text-white rounded-md hover:bg-opacity-70 transition-colors"
          >
            ← Retour
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Poster */}
          <div className="lg:w-1/3">
            <img
              src={getImageUrl(poster_path) || '/placeholder-movie.jpg'}
              alt={title}
              className="w-full max-w-md mx-auto rounded-lg shadow-lg"
              onError={(e) => {
                e.target.src = '/placeholder-movie.jpg';
              }}
            />
          </div>

          {/* Détails */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">⭐</span>
                  <span className="font-semibold">{rating}</span>
                  <span className="text-gray-500 ml-1">({vote_count?.toLocaleString()} votes)</span>
                </div>
                <span className="text-gray-600">{year}</span>
                <span className="text-gray-600">{duration}</span>
              </div>

              {/* Genres */}
              {genres && genres.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Synopsis */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Synopsis</h2>
                <p className="text-gray-700 leading-relaxed">
                  {overview || 'Aucun synopsis disponible.'}
                </p>
              </div>

              {/* Acteurs principaux */}
              {mainActors.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Acteurs principaux</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {mainActors.map((actor) => (
                      <div key={actor.id} className="text-center">
                        <img
                          src={getImageUrl(actor.profile_path, IMAGE_SIZES.profile) || '/placeholder-person.jpg'}
                          alt={actor.name}
                          className="w-20 h-20 rounded-full mx-auto mb-2 object-cover"
                          onError={(e) => {
                            e.target.src = '/placeholder-person.jpg';
                          }}
                        />
                        <p className="font-medium text-sm text-gray-900">{actor.name}</p>
                        <p className="text-xs text-gray-600">{actor.character}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Avis des spectateurs */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Avis des spectateurs</h2>
                {movieReviews.length > 0 ? (
                  <div className="space-y-4">
                    {movieReviews.map((review) => (
                      <div key={review.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-gray-900">
                            {review.author}
                          </h3>
                          {review.author_details?.rating && (
                            <div className="flex items-center">
                              <span className="text-yellow-500 mr-1">⭐</span>
                              <span className="text-sm font-medium">
                                {review.author_details.rating}/10
                              </span>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-700 text-sm line-clamp-4">
                          {review.content}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <div className="text-gray-400 mb-2">
                      <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <p className="text-gray-600 font-medium">Aucun avis disponible</p>
                    <p className="text-gray-500 text-sm mt-1">Ce film n'a pas encore reçu d'avis de la part des spectateurs.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
