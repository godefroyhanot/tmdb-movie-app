import { getImageUrl } from '../services/tmdbApi';

const MovieCard = ({ movie, onClick }) => {
  const { title, poster_path, release_date, genre_ids, overview, vote_average } = movie;
  
  const year = release_date ? new Date(release_date).getFullYear() : 'N/A';
  const rating = vote_average ? vote_average.toFixed(1) : 'N/A';

  return (
    <div 
      onClick={() => onClick(movie)}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-105 hover:shadow-lg"
    >
      <div className="relative">
        <img
          src={getImageUrl(poster_path) || '/placeholder-movie.jpg'}
          alt={title}
          className="w-full h-80 object-cover"
          onError={(e) => {
            e.target.src = '/placeholder-movie.jpg';
          }}
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
          ⭐ {rating}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-2">
          Année: {year}
        </p>
        
        <p className="text-gray-700 text-sm line-clamp-3">
          {overview || 'Aucune description disponible.'}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
