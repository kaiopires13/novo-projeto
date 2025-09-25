// Quiz Critters - Types and Data Definitions

export type Subject = 'math' | 'portuguese' | 'science' | 'history' | 'geography';
export type Grade = 1 | 2 | 3 | 4 | 5;
export type GameMode = 'practice' | 'competition';

export interface Question {
  id: number;
  grade: Grade;
  subject: Subject;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct answer (0-3)
  image?: string; // Optional image for the question
}

export interface GameState {
  grade?: Grade;
  subject?: Subject;
  mode?: GameMode;
  currentQuestionIndex: number;
  score: number;
  questions: Question[];
  isGameActive: boolean;
  competition?: CompetitionState;
  playerCount?: number;
  questionLimit?: number;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  order: number;
  tiebreakScore?: number;
}

export interface CompetitionState {
  players: Player[];
  currentPlayerIndex: number;
  isWaitingForAnswer: boolean;
  hasAnsweredCorrectly: boolean;
  gamePhase: 'setup' | 'playing' | 'tiebreaker' | 'finished';
  tiebreakPlayers: Player[];
}

export const SUBJECTS: Array<{
  key: Subject;
  name: string;
  icon: string;
  color: string;
}> = [
  { key: 'math', name: 'Matemática', icon: '🔢', color: 'math' },
  { key: 'portuguese', name: 'Português', icon: '📖', color: 'portuguese' },
  { key: 'science', name: 'Ciências', icon: '🔬', color: 'science' },
  { key: 'history', name: 'História', icon: '🏛️', color: 'history' },
  { key: 'geography', name: 'Geografia', icon: '🌍', color: 'geography' },
];

export const GRADES = [
  { number: 1 as Grade, name: '1º Ano', description: 'Primeiros passos na aprendizagem' },
  { number: 2 as Grade, name: '2º Ano', description: 'Descobrindo o mundo das letras' },
  { number: 3 as Grade, name: '3º Ano', description: 'Explorando novos conhecimentos' },
  { number: 4 as Grade, name: '4º Ano', description: 'Aprofundando os estudos' },
  { number: 5 as Grade, name: '5º Ano', description: 'Preparando-se para novas aventuras' },
];