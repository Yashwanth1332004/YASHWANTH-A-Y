import React from 'react';

interface SuggestionMenuProps {
  onSuggestionClick: (suggestion: string) => void;
  isLoading: boolean;
}

const suggestions = [
  "Tell me about the first Kannada talkie film.",
  "Who is Dr. Rajkumar?",
  "What was the 'golden age' of Kannada cinema?",
  "Recommend a movie for me.",
  "Explain a cinematic term.",
];

const SuggestionMenu: React.FC<SuggestionMenuProps> = ({ onSuggestionClick, isLoading }) => {
  return (
    <div className="pt-4">
      <p className="text-sm text-slate-400 mb-3 text-center">Don't know where to start? Try one of these prompts!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion)}
            disabled={isLoading}
            className="text-left p-3 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700/80 transition-all duration-200 text-slate-300 text-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestionMenu;