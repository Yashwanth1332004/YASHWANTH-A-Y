import React from 'react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieGalleryProps {
  movies: Movie[];
  onPosterClick: (movie: Movie) => void;
}

const MovieGallery: React.FC<MovieGalleryProps> = ({ movies, onPosterClick }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.title} movie={movie} onClick={onPosterClick} />
      ))}
    </div>
  );
};

export default MovieGallery;
