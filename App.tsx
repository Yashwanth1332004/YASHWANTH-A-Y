import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat, Type } from '@google/genai';
import { ChatMessage, Movie } from './types';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import MovieModal from './components/MovieModal';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              responseText: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                nullable: true,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    year: { type: Type.INTEGER },
                    director: { type: Type.STRING },
                    cast: { type: Type.ARRAY, items: { type: Type.STRING } },
                    synopsis: { type: Type.STRING },
                    poster_url: { type: Type.STRING, description: 'A URL to a representative movie poster image.' },
                  },
                  required: ['title', 'year', 'director', 'cast', 'synopsis', 'poster_url']
                }
              }
            },
            required: ['responseText']
          },
          systemInstruction: "You are 'SandalwoodGPT', a cinema guru for Kannada cinema. ALWAYS respond with a JSON object. The object must have a `responseText` string. If the user asks for movie recommendations, the object must also include a `recommendations` array, containing 3-4 movies. For each movie, provide a title, year, director, cast array, a brief synopsis, and a `poster_url`. The `responseText` should be a friendly, conversational message introducing the recommendations. For all other queries (greetings, trivia, cinematic terms), the `recommendations` key should be null or an empty array. Your `responseText` should be enthusiastic and engaging, using Kannada words like 'Super!' or 'Sakkath!'. When providing facts (names, years) in the `responseText` or `synopsis`, mark them with `[H]`. For example: `The director was Girish Kasaravalli [H].`.",
        },
      });

      setMessages([
        {
          role: 'model',
          parts: [{ text: "ನಮಸ್ಕಾರ! I'm SandalwoodGPT, your personal guide to the magical world of Kannada cinema. What a fantastic topic! Where should we start our journey? Are you curious about the silent era, the golden age, or maybe a specific actor? Sakkathagide, let's chat!" }],
        },
      ]);
    } catch (e: any) {
       setError(e.message || "Failed to initialize the chatbot. Please check the API key.");
    }
  }, []);
  
  const handlePosterClick = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text }] };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      if (!chatRef.current) throw new Error("Chat session not initialized.");

      const result = await chatRef.current.sendMessageStream({ message: text });
      let botResponseText = '';
      
      const botMessagePlaceholder: ChatMessage = { role: 'model', parts: [{ text: '' }] };
      setMessages(prev => [...prev, botMessagePlaceholder]);

      for await (const chunk of result) {
        botResponseText += chunk.text;
        // We can't parse incomplete JSON, so we wait until the stream is done.
        // We can show a generic "thinking..." message in the placeholder if desired.
      }
      
      try {
        const parsedResponse = JSON.parse(botResponseText);
        const newBotMessage: ChatMessage = {
          role: 'model',
          parts: [{ text: parsedResponse.responseText || 'I seem to be at a loss for words.' }],
          recommendations: parsedResponse.recommendations || [],
        };
         setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = newBotMessage;
            return newMessages;
        });
      } catch (parseError) {
          // Fallback if the response is not valid JSON
          console.error("JSON Parse Error:", parseError);
          const fallbackMessage: ChatMessage = { role: 'model', parts: [{ text: botResponseText || "I'm sorry, something went wrong with my response." }] };
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = fallbackMessage;
            return newMessages;
          });
      }

    } catch (e) {
      console.error(e);
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
      setMessages((prev) => prev.slice(0, -1)); // Remove placeholder
      setMessages((prev) => [...prev, { role: 'model', parts: [{ text: errorMessage }] }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const appStyle: React.CSSProperties = {
    backgroundColor: '#0f172a',
    backgroundImage: `radial-gradient(at 20% 80%, hsla(45, 100%, 50%, 0.1), transparent 50%), radial-gradient(at 80% 20%, hsla(0, 100%, 50%, 0.15), transparent 50%)`,
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
  };

  return (
    <div className="flex flex-col h-screen text-white font-sans" style={appStyle}>
      <header className="bg-slate-800/50 backdrop-blur-sm shadow-md p-4 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-center text-amber-400">Kannada Cinema Evolution Chatbot</h1>
        <p className="text-center text-slate-400 text-sm">Powered by Gemini</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <ChatWindow messages={messages} isLoading={isLoading} onSendMessage={handleSendMessage} onPosterClick={handlePosterClick} />
        {error && <div className="text-red-500 text-center mt-2">{error}</div>}
      </main>
      <footer className="p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
      <MovieModal isOpen={isModalOpen} movie={selectedMovie} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
