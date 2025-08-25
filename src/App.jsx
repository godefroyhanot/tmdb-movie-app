import { useState } from 'react';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  const handleMovieClick = (movie) => {
    setSelectedMovieId(movie.id);
    setCurrentView('details');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedMovieId(null);
  };

  return (
    <div className="App">
      {currentView === 'home' ? (
        <HomePage onMovieClick={handleMovieClick} />
      ) : (
        <MovieDetailsPage 
          movieId={selectedMovieId} 
          onBack={handleBackToHome} 
        />
      )}
    </div>
  );
}

export default App;
