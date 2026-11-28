import { Language, ModuleId } from "./content";

export type BookmarkItemType = "topic" | "question" | "glossary" | "flashcard";

export interface BookmarkItem {
  id: string;
  type: BookmarkItemType;
  title: string;
  subtitle?: string;
  path: string;
  savedAt: string;
}

export interface ActivityEntry {
  id: string;
  kind: "topic-visited" | "topic-completed" | "quiz-completed" | "flashcard-session" | "paper-answered";
  title: string;
  detail: string;
  path: string;
  timestamp: string;
}

export interface QuizAttempt {
  id: string;
  createdAt: string;
  mode: "timed" | "untimed";
  originScope: "past-paper" | "all";
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  durationSeconds: number;
  questionIds: string[];
  answers: Record<string, string>;
  missedQuestionIds: string[];
  moduleBreakdown: Partial<Record<ModuleId, { total: number; correct: number }>>;
}

export interface StudyState {
  version: 1;
  language: Language;
  completedTopicIds: string[];
  bookmarks: BookmarkItem[];
  lastVisited: {
    path: string;
    title: string;
    subtitle: string;
    updatedAt: string;
  } | null;
  paperAnswers: Record<string, { selectedOptionId: string; revealed: boolean }>;
  flashcardStatus: Record<string, "known" | "review">;
  quizHistory: QuizAttempt[];
  activityDates: string[]; // YYYY-MM-DD local dates
  recentActivity: ActivityEntry[];
  preferences: {
    showMalayalamSubtitles: boolean;
    compactReader: boolean;
  };
}
