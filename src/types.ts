export interface Expert {
  id: string;
  name: string;
  role: string;
  company: string;
  specialty: string[];
  rating: number;
  reviews: number;
  price: number;
  format: 'Vidéo' | 'Audio' | 'Chat';
  bio: string;
  avatar: string;
}

export interface Session {
  id: string;
  expertId: string;
  expertName: string;
  date: string;
  time: string;
  format: string;
  topic: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface Feedback {
  sessionId: string;
  score: number;
  confidence: number;
  communication: number;
  technical: number;
  strengths: string[];
  improvements: string[];
  nextSteps: string[];
  expertComment: string;
}
