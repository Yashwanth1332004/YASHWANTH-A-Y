import React, { useEffect } from 'react';
import { Movie } from '../types';
import CloseIcon from './icons/CloseIcon';

interface MovieModalProps {
  isOpen: boolean;
  movie: Movie | null;
  onClose: () => void;
}

const MovieModal: React.FC<MovieModalProps> = ({ isOpen, movie, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!isOpen || !movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm"
      aria-labelledby="movie-modal-title"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden border border-slate-700"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-white transition-colors z-10"
          aria-label="Close movie details"
        >
          <CloseIcon />
        </button>

        <div className="w-full md:w-1/3 flex-shrink-0">
          <img
            src={movie.poster_url}
            alt={`Poster for ${movie.title}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-2/3 p-6 overflow-y-auto">
          <h2 id="movie-modal-title" className="text-3xl font-bold text-amber-400">
            {movie.title} <span className="text-xl font-normal text-slate-400">({movie.year})</span>
          </h2>
          
          <div className="mt-4">
            <h3 className="font-semibold text-lg text-slate-200">Synopsis</h3>
            <p className="text-slate-400 mt-1 text-sm">{movie.synopsis}</p>
          </div>

          <div className="mt-4">
             <h3 className="font-semibold text-lg text-slate-200">Director</h3>
             <p className="text-slate-400 mt-1 text-sm">{movie.director}</p>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold text-lg text-slate-200">Main Cast</h3>
            <ul className="list-disc list-inside text-slate-400 mt-1 text-sm">
              {movie.cast.map((actor) => (
                <li key={actor}>{actor}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
