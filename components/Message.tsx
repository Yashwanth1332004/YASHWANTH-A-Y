import React from 'react';
import { ChatMessage } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';
import HistoryIcon from './icons/HistoryIcon';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';
  const messageText = message.parts.map(part => part.text).join('');

  const containerClasses = isModel
    ? 'flex justify-start items-start space-x-4'
    : 'flex justify-end items-start space-x-4 flex-row-reverse';

  const bubbleClasses = isModel
    ? 'bg-slate-700 text-slate-200 rounded-r-xl rounded-bl-xl'
    : 'bg-amber-600 text-white rounded-l-xl rounded-br-xl';
  
  const icon = isModel ? <BotIcon /> : <UserIcon />;

  // A more advanced markdown-to-html converter for bold text and historical fact indicators.
  const renderText = (text: string) => {
    // This regex splits the string by bold tags (**) and the historical marker [H], keeping the delimiters.
    const parts = text.split(/(\*\*.*?\*\*|\[H\])/g).filter(Boolean);

    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (part === '[H]') {
        return (
          <span key={index} className="relative inline-block align-middle ml-1 group cursor-help">
            <HistoryIcon />
            <span className="absolute bottom-full mb-2 w-max px-2 py-1 text-xs font-sans text-white bg-slate-600 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -translate-x-1/2 left-1/2 z-10">
              Verifiable historical fact
            </span>
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className={containerClasses}>
       <div className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-700 flex-shrink-0 mt-1">
          {icon}
       </div>
      <div className={`p-4 max-w-lg md:max-w-xl lg:max-w-2xl prose prose-invert prose-p:my-0 ${bubbleClasses}`}>
        <p className="whitespace-pre-wrap">{renderText(messageText)}</p>
      </div>
    </div>
  );
};

export default Message;