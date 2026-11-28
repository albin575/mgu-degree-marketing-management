import { ActivityEntry, BookmarkItem, QuizAttempt, StudyState } from "../types/storage";
import { Language } from "../types/content";

const STORAGE_KEY = "mg1dscbst100_study_v1";

export function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const DEFAULT_STUDY_STATE: StudyState = {
  version: 1,
  language: "en",
  completedTopicIds: [],
  bookmarks: [],
  lastVisited: null,
  paperAnswers: {},
  flashcardStatus: {},
  quizHistory: [],
  activityDates: [],
  recentActivity: [],
  preferences: {
    showMalayalamSubtitles: true,
    compactReader: false
  }
};

export function loadStudyState(): { state: StudyState; storageError: string | null } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: DEFAULT_STUDY_STATE, storageError: null };
    }
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    if (!parsed || parsed.version !== 1) {
      return { state: DEFAULT_STUDY_STATE, storageError: null };
    }
    return {
      state: {
        ...DEFAULT_STUDY_STATE,
        ...parsed,
        language: parsed.language === "ml" ? "ml" : "en",
        completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds : [],
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        paperAnswers: parsed.paperAnswers && typeof parsed.paperAnswers === "object" ? parsed.paperAnswers : {},
        flashcardStatus: parsed.flashcardStatus && typeof parsed.flashcardStatus === "object" ? parsed.flashcardStatus : {},
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
        activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
        recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
        preferences: {
          ...DEFAULT_STUDY_STATE.preferences,
          ...(parsed.preferences ?? {})
        }
      },
      storageError: null
    };
  } catch {
    return {
      state: DEFAULT_STUDY_STATE,
      storageError: "Local study progress could not be parsed cleanly; initialized a fresh session."
    };
  }
}

export function saveStudyState(state: StudyState): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return null;
  } catch {
    return "Browser storage is full or unavailable; progress may not persist after refresh.";
  }
}

export function computeStudyStreak(activityDates: string[]): number {
  if (!activityDates.length) return 0;
  const uniqueSet = new Set(activityDates);
  const today = getTodayLocalISO();

  const cursor = new Date();
  if (!uniqueSet.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const d = String(cursor.getDate()).padStart(2, "0");
    const iso = `${y}-${m}-${d}`;
    if (uniqueSet.has(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function appendActivity(
  state: StudyState,
  entry: Omit<ActivityEntry, "id" | "timestamp">
): Pick<StudyState, "activityDates" | "recentActivity"> {
  const today = getTodayLocalISO();
  const activityDates = state.activityDates.includes(today)
    ? state.activityDates
    : [...state.activityDates, today].slice(-90);

  const newEntry: ActivityEntry = {
    ...entry,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString()
  };

  // Avoid consecutive identical activity spam
  const filtered = state.recentActivity.filter(
    (item, idx) => !(idx === 0 && item.kind === entry.kind && item.path === entry.path && item.title === entry.title)
  );

  return {
    activityDates,
    recentActivity: [newEntry, ...filtered].slice(0, 12)
  };
}

export function toggleBookmarkList(
  bookmarks: BookmarkItem[],
  item: Omit<BookmarkItem, "savedAt">
): { next: BookmarkItem[]; added: boolean } {
  const exists = bookmarks.some((b) => b.id === item.id && b.type === item.type);
  if (exists) {
    return {
      next: bookmarks.filter((b) => !(b.id === item.id && b.type === item.type)),
      added: false
    };
  }
  return {
    next: [{ ...item, savedAt: new Date().toISOString() }, ...bookmarks],
    added: true
  };
}

export function updateLanguagePreference(state: StudyState, language: Language): StudyState {
  return { ...state, language };
}

export function recordQuizHistory(state: StudyState, attempt: QuizAttempt): StudyState {
  const activity = appendActivity(state, {
    kind: "quiz-completed",
    title: `Mock Exam: ${attempt.correctCount}/${attempt.totalQuestions} (${attempt.scorePercent}%)`,
    detail: attempt.mode === "timed" ? "Timed session" : "Untimed session",
    path: "/mock-exam"
  });
  return {
    ...state,
    quizHistory: [attempt, ...state.quizHistory].slice(0, 20),
    ...activity
  };
}
