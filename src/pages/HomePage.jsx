import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import GenreFilter from '../components/GenreFilter';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { searchMovies, getPopularMovies, getMoviesByGenre } from '../services/tmdbApi';

const MOVIES_PER_PAGE = 10;

const HomePage = ({ onMovieClick }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = async (query = '', genre = null, page = 1) => {
    setLoading(true);
    setError(null);

    try {
      let response;
      
      if (query) {
        response = await searchMovies(query, page);
      } else if (genre) {
        response = await getMoviesByGenre(genre, page);
      } else {
        response = await getPopularMovies(page);
      }

      setMovies(response.results || []);
      setTotalPages(Math.min(response.total_pages || 0, 500)); // TMDb limite à 500 pages
      setTotalResults(response.total_results || 0);
    } catch (err) {
      setError('Erreur lors du chargement des films. Veuillez réessayer.');
      setMovies([]);
      setTotalPages(0);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(searchQuery, selectedGenre, currentPage);
  }, [searchQuery, selectedGenre, currentPage]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedGenre(null);
    setCurrentPage(1);
  };

  const handleGenreChange = (genreId) => {
    setSelectedGenre(genreId);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    fetchMovies(searchQuery, selectedGenre, currentPage);
  };

  // Pagination côté client pour limiter à 10 films par page
  const startIndex = (currentPage - 1) * MOVIES_PER_PAGE;
  const endIndex = startIndex + MOVIES_PER_PAGE;
  const displayedMovies = movies.slice(0, MOVIES_PER_PAGE); // TMDb retourne 20 par page, on en prend 10

  const getTitle = () => {
    if (searchQuery) return `Résultats pour "${searchQuery}"`;
    if (selectedGenre) return 'Films par genre';
    return 'Films populaires';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎬 TMDb Movie App
          </h1>
          <p className="text-gray-600 mb-8">
            Découvrez les meilleurs films du moment
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Filtres par genre */}
        {!searchQuery && (
          <div className="mb-8">
            <GenreFilter 
              selectedGenre={selectedGenre}
              onGenreChange={handleGenreChange}
            />
          </div>
        )}

        {/* Titre de section */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            {getTitle()}
          </h2>
          {totalResults > 0 && (
            <p className="text-gray-600">
              {totalResults.toLocaleString()} résultat{totalResults > 1 ? 's' : ''} trouvé{totalResults > 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Contenu principal */}
        {loading ? (
          <LoadingSpinner size="large" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : movies.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎭</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun film trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier votre recherche ou de choisir un autre genre.
            </p>
          </div>
        ) : (
          <>
            {/* Grille de films */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={onMovieClick}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;
