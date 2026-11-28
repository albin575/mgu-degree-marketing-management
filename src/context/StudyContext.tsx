import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Language } from "../types/content";
import { BookmarkItem, BookmarkItemType, QuizAttempt, StudyState } from "../types/storage";
import {
  appendActivity,
  computeStudyStreak,
  DEFAULT_STUDY_STATE,
  loadStudyState,
  recordQuizHistory,
  saveStudyState,
  toggleBookmarkList
} from "../storage/studyStorage";

interface ToastMessage {
  id: number;
  text: string;
}

interface StudyContextValue {
  state: StudyState;
  storageError: string | null;
  streakDays: number;
  toast: ToastMessage | null;
  notify: (text: string) => void;
  setLanguage: (lang: Language) => void;
  toggleTopicComplete: (topicId: string, topicTitle: string, path: string) => void;
  isTopicCompleted: (topicId: string) => boolean;
  toggleBookmark: (item: Omit<BookmarkItem, "savedAt">) => void;
  isBookmarked: (id: string, type: BookmarkItemType) => boolean;
  setLastVisited: (path: string, title: string, subtitle: string) => void;
  recordPaperAnswer: (questionId: string, selectedOptionId: string, revealed: boolean, label?: string) => void;
  resetPaperAnswer: (questionId: string) => void;
  setFlashcardStatus: (cardId: string, status: "known" | "review") => void;
  resetFlashcards: () => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  toggleCompactReader: () => void;
  clearAllProgress: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadStudyState(), []);
  const [state, setState] = useState<StudyState>(initial.state);
  const [storageError, setStorageError] = useState<string | null>(initial.storageError);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const err = saveStudyState(state);
    if (err) setStorageError(err);
  }, [state]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setState((prev) => ({ ...prev, language: lang }));
      notify(lang === "ml" ? "മലയാളം ഇന്റർഫേസ് തിരഞ്ഞെടുത്തു" : "Switched interface to English");
    },
    [notify]
  );

  const toggleTopicComplete = useCallback(
    (topicId: string, topicTitle: string, path: string) => {
      setState((prev) => {
        const exists = prev.completedTopicIds.includes(topicId);
        const completedTopicIds = exists
          ? prev.completedTopicIds.filter((id) => id !== topicId)
          : [...prev.completedTopicIds, topicId];

        const activity = exists
          ? { activityDates: prev.activityDates, recentActivity: prev.recentActivity }
          : appendActivity(prev, {
              kind: "topic-completed",
              title: topicTitle,
              detail: "Marked topic complete",
              path
            });

        return {
          ...prev,
          completedTopicIds,
          ...activity
        };
      });
      notify("Study progress updated");
    },
    [notify]
  );

  const isTopicCompleted = useCallback(
    (topicId: string) => state.completedTopicIds.includes(topicId),
    [state.completedTopicIds]
  );

  const toggleBookmark = useCallback(
    (item: Omit<BookmarkItem, "savedAt">) => {
      let added = false;
      setState((prev) => {
        const result = toggleBookmarkList(prev.bookmarks, item);
        added = result.added;
        return { ...prev, bookmarks: result.next };
      });
      notify(added ? "Saved to bookmarks" : "Removed from bookmarks");
    },
    [notify]
  );

  const isBookmarked = useCallback(
    (id: string, type: BookmarkItemType) => state.bookmarks.some((b) => b.id === id && b.type === type),
    [state.bookmarks]
  );

  const setLastVisited = useCallback((path: string, title: string, subtitle: string) => {
    setState((prev) => {
      const activity = appendActivity(prev, {
        kind: "topic-visited",
        title,
        detail: subtitle,
        path
      });
      return {
        ...prev,
        lastVisited: {
          path,
          title,
          subtitle,
          updatedAt: new Date().toISOString()
        },
        ...activity
      };
    });
  }, []);

  const recordPaperAnswer = useCallback(
    (questionId: string, selectedOptionId: string, revealed: boolean, label?: string) => {
      setState((prev) => {
        const activity = revealed
          ? appendActivity(prev, {
              kind: "paper-answered",
              title: label ?? "Past paper question checked",
              detail: "Reviewed answer & explanation",
              path: "/past-papers"
            })
          : { activityDates: prev.activityDates, recentActivity: prev.recentActivity };

        return {
          ...prev,
          paperAnswers: {
            ...prev.paperAnswers,
            [questionId]: { selectedOptionId, revealed }
          },
          ...activity
        };
      });
    },
    []
  );

  const resetPaperAnswer = useCallback((questionId: string) => {
    setState((prev) => {
      const next = { ...prev.paperAnswers };
      delete next[questionId];
      return { ...prev, paperAnswers: next };
    });
  }, []);

  const setFlashcardStatus = useCallback((cardId: string, status: "known" | "review") => {
    setState((prev) => {
      const activity = appendActivity(prev, {
        kind: "flashcard-session",
        title: status === "known" ? "Mastered flashcard" : "Queued flashcard for review",
        detail: cardId.toUpperCase(),
        path: "/flashcards"
      });
      return {
        ...prev,
        flashcardStatus: {
          ...prev.flashcardStatus,
          [cardId]: status
        },
        ...activity
      };
    });
  }, []);

  const resetFlashcards = useCallback(() => {
    setState((prev) => ({ ...prev, flashcardStatus: {} }));
    notify("Flashcard deck progress reset");
  }, [notify]);

  const recordQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setState((prev) => recordQuizHistory(prev, attempt));
  }, []);

  const toggleCompactReader = useCallback(() => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        compactReader: !prev.preferences.compactReader
      }
    }));
  }, []);

  const clearAllProgress = useCallback(() => {
    setState(DEFAULT_STUDY_STATE);
    notify("Local study progress cleared");
  }, [notify]);

  const streakDays = useMemo(() => computeStudyStreak(state.activityDates), [state.activityDates]);

  const value: StudyContextValue = {
    state,
    storageError,
    streakDays,
    toast,
    notify,
    setLanguage,
    toggleTopicComplete,
    isTopicCompleted,
    toggleBookmark,
    isBookmarked,
    setLastVisited,
    recordPaperAnswer,
    resetPaperAnswer,
    setFlashcardStatus,
    resetFlashcards,
    recordQuizAttempt,
    toggleCompactReader,
    clearAllProgress
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error("useStudy must be used within StudyProvider");
  return ctx;
}
