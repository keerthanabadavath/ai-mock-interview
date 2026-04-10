// ==========================================
// Core domain types for the AI Mock Interview Platform
// ==========================================

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SubmissionResult = 'Pending' | 'Passed' | 'Failed' | 'Error';

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  created_at?: string;
}

export interface Submission {
  id: string;
  user_id: string;
  problem_id: string;
  code: string;
  language: string;
  result: SubmissionResult;
  execution_time?: number;
  memory_used?: number;
  feedback?: string;
  created_at?: string;
  // Joined
  problems?: { title: string };
}

export interface Interview {
  id: string;
  user_id: string;
  score: number;
  feedback: string;
  duration: number;
  created_at?: string;
}

export interface Analytics {
  id: string;
  user_id: string;
  accuracy: number;
  avg_time: number;
  weak_topics: string[];
  created_at?: string;
  updated_at?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at?: string;
}

// Piston API types
export interface PistonExecuteRequest {
  language: string;
  version: string;
  files: { content: string }[];
  stdin?: string;
}

export interface PistonExecuteResponse {
  run: {
    stdout: string;
    stderr: string;
    code: number;
    signal: string | null;
    output: string;
  };
  compile?: {
    stdout: string;
    stderr: string;
    code: number;
  };
}

// Gemini feedback types
export interface AIFeedback {
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  recommended_topics: string[];
  overall_score: number;
}

// MCQ types
export interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correct_answer: number; // index
  topic: string;
  difficulty: Difficulty;
}

// Interview session
export type InterviewRoundType = 'coding' | 'mcq' | 'voice';

export interface InterviewSession {
  id: string;
  rounds: InterviewRoundType[];
  currentRound: number;
  scores: Record<InterviewRoundType, number>;
  startTime: number;
  duration: number; // seconds
  difficulty: Difficulty;
}
