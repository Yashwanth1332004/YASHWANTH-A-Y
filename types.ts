import { Role } from '@google/genai';

export { Role };

export interface MessagePart {
  text: string;
}

export interface Movie {
  title: string;
  year: number;
  director: string;
  cast: string[];
  synopsis: string;
  poster_url: string;
}

export interface ChatMessage {
  role: Role;
  parts: MessagePart[];
  recommendations?: Movie[];
}
