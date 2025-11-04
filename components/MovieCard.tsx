import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onClick(movie)}
      aria-label={`View details for ${movie.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick(movie) }}
    >
      <div className="aspect-[2/3] w-full overflow-hidden rounded-lg bg-slate-800 border border-slate-700 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-amber-500/20">
        <img
          src={movie.poster_url}
          alt={`Poster for ${movie.title}`}
          className="w-full h-full object-cover"
          onError={(e) => { 
            // Fallback for broken image links
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x300.png?text=No+Image';
          }}
        />
      </div>
      <h3 className="mt-2 text-sm text-slate-300 truncate font-semibold">{movie.title}</h3>
      <p className="text-xs text-slate-500">{movie.year}</p>
    </div>
  );
};

export default MovieCard;
