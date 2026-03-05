
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
  GENERAL = 'GENERAL'
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  registrationId?: string;
  employeeId?: string;
  systemId?: string;
  photoUrl?: string;
  address?: string;
  bio?: string;
  location?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
    facebook?: string;
    instagram?: string;
  };
  stats: UserStats;
  isActive: boolean;
  friends: string[];
  friendRequests: string[];
  badges: string[];
  rating: number;
  limits: {
    contests24h: number;
    certificates24h: number;
    friends24h: number;
    practice24h: number;
  };
}

export interface UserStats {
  bestWpm: number;
  avgWpm: number;
  avgAccuracy: number;
  totalTests: number;
  history: {
    date: string;
    wpm: number;
    accuracy: number;
  }[];
}

export interface Contest {
  id: string;
  title: string;
  description: string;
  startTime: string; // ISO String
  endTime: string;   // ISO String
  durationMinutes: 1 | 2 | 5 | 10;
  participants: number;
  status: 'UPCOMING' | 'ACTIVE' | 'COMPLETED';
  contestText: string;
  createdBy: string;
  isPrivate: boolean;
  results?: ContestResult[];
}

export interface ContestResult {
  userId: string;
  username: string;
  wpm: number;
  accuracy: number;
  timestamp: string;
}

export interface TypingResult {
  wpm: number;
  accuracy: number;
  timeTaken: number;
  totalChars: number;
  errors: number;
  timestamp: string;
  type: 'PRACTICE' | 'CONTEST';
}

export interface AppSettings {
  theme: 'dark' | 'light';
  language: 'en' | 'bn';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  aiEnabled: boolean;
  aiRateLimit: number;
}
