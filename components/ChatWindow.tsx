import React, { useRef, useEffect } from 'react';
import { ChatMessage, Movie } from '../types';
import Message from './Message';
import LoadingSpinner from './LoadingSpinner';
import SuggestionMenu from './SuggestionMenu';
import MovieGallery from './MovieGallery';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  onPosterClick: (movie: Movie) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, onSendMessage, onPosterClick }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="space-y-6">
      {messages.map((msg, index) => (
        <React.Fragment key={index}>
          <Message message={msg} />
          {msg.recommendations && msg.recommendations.length > 0 && (
             <div className="pl-14"> {/* Aligns gallery with the message bubble */}
                <MovieGallery movies={msg.recommendations} onPosterClick={onPosterClick} />
             </div>
          )}
        </React.Fragment>
      ))}

      {messages.length === 1 && !isLoading && (
        <SuggestionMenu onSuggestionClick={onSendMessage} isLoading={isLoading} />
      )}

      {isLoading && (
        <div className="flex justify-start items-center space-x-4">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-700 flex-shrink-0">
                <LoadingSpinner />
            </div>
        </div>
      )}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default ChatWindow;
