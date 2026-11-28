import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle
} from "lucide-react";
import { PAST_QUESTIONS } from "../data/pastQuestions";
import { PRACTICE_QUESTIONS } from "../data/practiceQuestions";
import { MODULES } from "../data/modules";
import { ModuleId, QuestionRecord } from "../types/content";
import { QuizAttempt } from "../types/storage";
import { useStudy } from "../context/StudyContext";
import { getTopicById } from "../data/topics";

type ExamPhase = "setup" | "active" | "results";

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const MockExamPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, recordQuizAttempt } = useStudy();

  const [phase, setPhase] = useState<ExamPhase>("setup");
  const [originScope, setOriginScope] = useState<"past-paper" | "all">("past-paper");
  const [selectedModules, setSelectedModules] = useState<ModuleId[]>(MODULES.map((m) => m.id));
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);

  const [examQuestions, setExamQuestions] = useState<QuestionRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [reviewMissedOnly, setReviewMissedOnly] = useState<boolean>(false);
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(null);

  const availablePool = useMemo(() => {
    const base = originScope === "past-paper" ? PAST_QUESTIONS : [...PAST_QUESTIONS, ...PRACTICE_QUESTIONS];
    return base.filter((q) => selectedModules.includes(q.moduleId));
  }, [originScope, selectedModules]);

  const startSession = (
    poolOverride?: QuestionRecord[],
    countOverride?: number,
    isTimed = timedMode
  ) => {
    const source = poolOverride ?? availablePool;
    if (source.length === 0) return;

    const chosen = shuffleArray(source).slice(0, Math.min(countOverride ?? questionCount, source.length));
    const totalSecs = isTimed ? Math.max(chosen.length * 60, 60) : 0;

    setExamQuestions(chosen);
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setSecondsLeft(totalSecs);
    setElapsedSeconds(0);
    setShowConfirmSubmit(false);
    setReviewMissedOnly(false);
    setLatestAttempt(null);
    setPhase("active");
  };

  // Support direct "Start a 10-question practice session" link
  useEffect(() => {
    if (searchParams.get("preset") === "quick10" && phase === "setup") {
      setSearchParams({}, { replace: true });
      startSession(PAST_QUESTIONS, 10, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Countdown & elapsed timer
  useEffect(() => {
    if (phase !== "active") return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timedMode) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timedMode]);

  useEffect(() => {
    if (phase === "active" && timedMode && secondsLeft === 0 && elapsedSeconds > 0) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase, timedMode]);

  const finalizeExam = () => {
    const moduleBreakdown: QuizAttempt["moduleBreakdown"] = {};
    let correctCount = 0;
    const missedQuestionIds: string[] = [];

    for (const q of examQuestions) {
      const modStats = moduleBreakdown[q.moduleId] ?? { total: 0, correct: 0 };
      modStats.total += 1;
      if (answers[q.id] === q.correctOptionId) {
        correctCount += 1;
        modStats.correct += 1;
      } else {
        missedQuestionIds.push(q.id);
      }
      moduleBreakdown[q.moduleId] = modStats;
    }

    const attempt: QuizAttempt = {
      id: `quiz-${Date.now()}`,
      createdAt: new Date().toISOString(),
      mode: timedMode ? "timed" : "untimed",
      originScope,
      totalQuestions: examQuestions.length,
      correctCount,
      scorePercent: examQuestions.length ? Math.round((correctCount / examQuestions.length) * 100) : 0,
      durationSeconds: elapsedSeconds,
      questionIds: examQuestions.map((q) => q.id),
      answers,
      missedQuestionIds,
      moduleBreakdown
    };

    recordQuizAttempt(attempt);
    setLatestAttempt(attempt);
    setShowConfirmSubmit(false);
    setPhase("results");
  };

  const toggleModule = (modId: ModuleId) => {
    setSelectedModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const toggleFlagQuestion = (qId: string) => {
    setFlaggedIds((prev) => (prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]));
  };

  const unansweredIndices = examQuestions
    .map((q, idx) => (!answers[q.id] ? idx : -1))
    .filter((idx) => idx !== -1);

  if (phase === "setup") {
    return (
      <div className="page-stack">
        <header className="card page-header">
          <div className="hero-kicker-row">
            <span className="pill-badge primary">Mock Exam Simulator</span>
            <span className="pill-badge neutral">Timed &amp; Untimed Modes</span>
          </div>
          <h1>Configure Your Mock Exam</h1>
          <p className="muted-sm">
            Practice with authentic MG1DSCBST100 November 2024 past-paper questions or include newly generated
            supplementary questions covering all five note modules. Each question clearly shows its source origin.
          </p>
        </header>

        <div className="two-col-grid">
          <section className="card setup-card">
            <h2>1. Question Pool &amp; Topics</h2>

            <div className="field-group">
              <span className="field-label">Question source</span>
              <div className="radio-card-stack">
                <label className={`radio-card ${originScope === "past-paper" ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="originScope"
                    checked={originScope === "past-paper"}
                    onChange={() => setOriginScope("past-paper")}
                  />
                  <div>
                    <strong>Authentic Past Paper Only ({PAST_QUESTIONS.length} Qs)</strong>
                    <span className="muted-xs">MG1DSCBST100 Nov 2024 · QP Code 24900052</span>
                  </div>
                </label>

                <label className={`radio-card ${originScope === "all" ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="originScope"
                    checked={originScope === "all"}
                    onChange={() => setOriginScope("all")}
                  />
                  <div>
                    <strong>Past Paper + Notes Practice ({PAST_QUESTIONS.length + PRACTICE_QUESTIONS.length} Qs)</strong>
                    <span className="muted-xs">
                      Adds {PRACTICE_QUESTIONS.length} clearly badged practice questions from MBA notes
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div className="field-group">
              <div className="section-header-row">
                <span className="field-label">Select modules</span>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() =>
                    setSelectedModules(
                      selectedModules.length === MODULES.length ? [] : MODULES.map((m) => m.id)
                    )
                  }
                >
                  {selectedModules.length === MODULES.length ? "Clear all" : "Select all"}
                </button>
              </div>
              <div className="checkbox-stack">
                {MODULES.map((m) => (
                  <label key={m.id} className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={selectedModules.includes(m.id)}
                      onChange={() => toggleModule(m.id)}
                    />
                    <span>
                      Module {m.number}: {m.title}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </section>

          <section className="card setup-card">
            <h2>2. Question Count &amp; Timing</h2>

            <div className="field-group">
              <span className="field-label">Number of questions ({availablePool.length} available)</span>
              <div className="preset-row">
                {[10, 20, 30, 45].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    className={`seg-btn ${questionCount === cnt ? "is-active" : ""}`}
                    onClick={() => setQuestionCount(cnt)}
                    disabled={availablePool.length === 0}
                  >
                    {cnt === 45 ? "45 (Exam Size)" : `${cnt} Qs`}
                  </button>
                ))}
                <button
                  type="button"
                  className={`seg-btn ${questionCount >= availablePool.length && availablePool.length > 0 ? "is-active" : ""}`}
                  onClick={() => setQuestionCount(availablePool.length || 10)}
                  disabled={availablePool.length === 0}
                >
                  All ({availablePool.length})
                </button>
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">Exam mode</span>
              <div className="radio-card-stack">
                <label className={`radio-card ${timedMode ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="timedMode"
                    checked={timedMode}
                    onChange={() => setTimedMode(true)}
                  />
                  <div>
                    <strong>Timed Mode ({Math.min(questionCount, availablePool.length || 1)} min)</strong>
                    <span className="muted-xs">Visible countdown clock (1 minute per question)</span>
                  </div>
                </label>
                <label className={`radio-card ${!timedMode ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="timedMode"
                    checked={!timedMode}
                    onChange={() => setTimedMode(false)}
                  />
                  <div>
                    <strong>Untimed Study Mode</strong>
                    <span className="muted-xs">No countdown pressure; take time to analyze statements</span>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="button"
              className="btn primary lg full-width"
              disabled={availablePool.length === 0}
              onClick={() => startSession()}
            >
              <Play size={17} aria-hidden="true" />
              <span>Start Mock Exam</span>
            </button>

            {availablePool.length === 0 && (
              <p className="error-inline">Select at least one module to start the mock exam.</p>
            )}
          </section>
        </div>

        {state.quizHistory.length > 0 && (
          <section className="card">
            <h2>Recent Mock Exam Attempts</h2>
            <div className="table-scroll">
              <table className="editorial-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Score</th>
                    <th>Mode</th>
                    <th>Source Pool</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {state.quizHistory.slice(0, 5).map((attempt) => (
                    <tr key={attempt.id}>
                      <td>{new Date(attempt.createdAt).toLocaleString()}</td>
                      <td>
                        <strong>
                          {attempt.correctCount}/{attempt.totalQuestions}
                        </strong>{" "}
                        ({attempt.scorePercent}%)
                      </td>
                      <td>{attempt.mode === "timed" ? "Timed" : "Untimed"}</td>
                      <td>{attempt.originScope === "past-paper" ? "Past Paper Only" : "Past Paper + Practice"}</td>
                      <td>{formatClock(attempt.durationSeconds)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === "active") {
    const q = examQuestions[currentIndex];
    const mod = MODULES.find((m) => m.id === q.moduleId);
    const isFlagged = flaggedIds.includes(q.id);
    const stemLines = q.stem.split("\n");

    return (
      <div className="page-stack">
        <div className="card exam-topbar">
          <div className="exam-topbar-left">
            <span className="pill-badge primary">
              Question {currentIndex + 1} of {examQuestions.length}
            </span>
            <span className={`origin-tag ${q.origin}`}>
              {q.origin === "past-paper"
                ? "Past Paper · MG1DSCBST100"
                : "Generated Practice · Not from Past Paper"}
            </span>
          </div>

          <div className="exam-topbar-right">
            {timedMode && (
              <div className={`timer-pill ${secondsLeft <= 60 ? "is-urgent" : ""}`} aria-live="off">
                <Clock size={16} aria-hidden="true" />
                <span>{formatClock(secondsLeft)}</span>
              </div>
            )}
            <button type="button" className="btn secondary" onClick={() => setShowConfirmSubmit(true)}>
              Submit Exam
            </button>
          </div>
        </div>

        <div className="exam-workspace">
          <article className="card exam-question-pane">
            <div className="question-meta-row">
              <div className="question-badges">
                <span className="pill-badge neutral">
                  {mod ? `Module ${mod.number}: ${mod.title}` : q.moduleId}
                </span>
                <span className="pill-badge neutral">
                  Part {q.part} · [{q.learningDomain}]
                </span>
              </div>

              <button
                type="button"
                className={`icon-pill-btn ${isFlagged ? "is-saved" : ""}`}
                onClick={() => toggleFlagQuestion(q.id)}
              >
                <Flag size={14} aria-hidden="true" />
                <span>{isFlagged ? "Marked for review" : "Mark for review"}</span>
              </button>
            </div>

            <div className="question-stem" lang="en">
              {stemLines.map((line, i) => (
                <p key={i} className={i === 0 ? "stem-lead" : "stem-sub"}>
                  {line}
                </p>
              ))}
            </div>

            <div className="options-grid" role="radiogroup" aria-label={`Options for exam question ${currentIndex + 1}`}>
              {q.options.map((opt, idx) => {
                const letter = ["a", "b", "c", "d"][idx] ?? "a";
                const isSelected = answers[q.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`option-btn ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                    lang="en"
                  >
                    <span className="option-letter">{letter})</span>
                    <span className="option-text">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="exam-nav-row">
              <button
                type="button"
                className="btn ghost"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>

              {unansweredIndices.length > 0 && (
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => {
                    const nextUnanswered = unansweredIndices.find((idx) => idx > currentIndex) ?? unansweredIndices[0];
                    setCurrentIndex(nextUnanswered);
                  }}
                >
                  Jump to unanswered ({unansweredIndices.length})
                </button>
              )}

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
                >
                  <span>Next</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn primary" onClick={() => setShowConfirmSubmit(true)}>
                  Finish &amp; Review
                </button>
              )}
            </div>
          </article>

          <aside className="card exam-palette-pane" aria-label="Question navigator">
            <h3>Question Navigator</h3>
            <p className="muted-xs">
              Answered {examQuestions.length - unansweredIndices.length}/{examQuestions.length} · Unanswered{" "}
              {unansweredIndices.length}
            </p>
            <div className="palette-grid">
              {examQuestions.map((item, idx) => {
                const answered = Boolean(answers[item.id]);
                const flagged = flaggedIds.includes(item.id);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`palette-dot ${isCurrent ? "is-current" : ""} ${answered ? "is-answered" : ""} ${
                      flagged ? "is-flagged" : ""
                    }`}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Question ${idx + 1}${answered ? ", answered" : ", unanswered"}${
                      flagged ? ", flagged" : ""
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {showConfirmSubmit && (
          <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Confirm submission">
            <div className="card confirm-modal">
              <h2>Submit Mock Exam?</h2>
              <p>
                You have answered <strong>{examQuestions.length - unansweredIndices.length}</strong> of{" "}
                <strong>{examQuestions.length}</strong> questions.
                {unansweredIndices.length > 0
                  ? ` There are ${unansweredIndices.length} unanswered question(s).`
                  : " All questions are answered."}
              </p>
              <div className="confirm-actions">
                {unansweredIndices.length > 0 && (
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => {
                      setShowConfirmSubmit(false);
                      setCurrentIndex(unansweredIndices[0]);
                    }}
                  >
                    Review unanswered
                  </button>
                )}
                <button type="button" className="btn secondary" onClick={() => setShowConfirmSubmit(false)}>
                  Keep working
                </button>
                <button type="button" className="btn primary" onClick={finalizeExam}>
                  Confirm &amp; Score
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Results Phase
  const attempt = latestAttempt!;
  const missedQuestions = examQuestions.filter((q) => attempt.missedQuestionIds.includes(q.id));
  const displayedReview = reviewMissedOnly ? missedQuestions : examQuestions;

  return (
    <div className="page-stack">
      <section className="card results-hero">
        <div>
          <span className="pill-badge primary">Mock Exam Completed</span>
          <h1>
            Score: {attempt.correctCount} / {attempt.totalQuestions} ({attempt.scorePercent}%)
          </h1>
          <p className="muted-sm">
            Completed in {formatClock(attempt.durationSeconds)} ·{" "}
            {attempt.mode === "timed" ? "Timed mode" : "Untimed mode"}
          </p>
        </div>

        <div className="results-actions">
          {missedQuestions.length > 0 && (
            <button
              type="button"
              className="btn primary"
              onClick={() => startSession(missedQuestions, missedQuestions.length, false)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Retry missed questions ({missedQuestions.length})</span>
            </button>
          )}
          <button type="button" className="btn secondary" onClick={() => setPhase("setup")}>
            <ClipboardCheck size={16} aria-hidden="true" />
            <span>New mock setup</span>
          </button>
        </div>
      </section>

      <section className="card">
        <h2>Topic-Wise Performance</h2>
        <div className="module-perf-list">
          {MODULES.map((mod) => {
            const stats = attempt.moduleBreakdown[mod.id];
            if (!stats || stats.total === 0) return null;
            const pct = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={mod.id} className="perf-row">
                <div className="perf-label">
                  <strong>
                    Module {mod.number}: {mod.title}
                  </strong>
                  <span className="muted-sm">
                    {stats.correct}/{stats.total} ({pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="page-stack">
        <div className="section-header-row">
          <h2>Answer Review</h2>
          <div className="segmented-control">
            <button
              type="button"
              className={`seg-btn ${!reviewMissedOnly ? "is-active" : ""}`}
              onClick={() => setReviewMissedOnly(false)}
            >
              All ({examQuestions.length})
            </button>
            <button
              type="button"
              className={`seg-btn ${reviewMissedOnly ? "is-active" : ""}`}
              onClick={() => setReviewMissedOnly(true)}
            >
              Missed Only ({missedQuestions.length})
            </button>
          </div>
        </div>

        {displayedReview.length === 0 ? (
          <div className="card empty-state">
            <p>Perfect score—you did not miss any questions in this session.</p>
          </div>
        ) : (
          displayedReview.map((q, idx) => {
            const chosenId = attempt.answers[q.id];
            const isCorrect = chosenId === q.correctOptionId;
            const topic = q.relatedTopicId ? getTopicById(q.relatedTopicId) : undefined;
            return (
              <article key={q.id} className="card question-card">
                <div className="question-meta-row">
                  <div className="question-badges">
                    <span className={`pill-badge ${isCorrect ? "primary" : "warning"}`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle2 size={14} aria-hidden="true" /> Correct
                        </>
                      ) : (
                        <>
                          <XCircle size={14} aria-hidden="true" /> {chosenId ? "Incorrect" : "Unanswered"}
                        </>
                      )}
                    </span>
                    <span className={`origin-tag ${q.origin}`}>
                      {q.origin === "past-paper"
                        ? "Past Paper · MG1DSCBST100"
                        : "Generated Practice · Not from Past Paper"}
                    </span>
                  </div>
                  <span className="muted-xs">Item {idx + 1}</span>
                </div>

                <div className="question-stem" lang="en">
                  {q.stem.split("\n").map((line, i) => (
                    <p key={i} className={i === 0 ? "stem-lead" : "stem-sub"}>
                      {line}
                    </p>
                  ))}
                </div>

                <div className="review-options">
                  {q.options.map((opt, oIdx) => {
                    const letter = ["a", "b", "c", "d"][oIdx] ?? "a";
                    const correctOpt = opt.id === q.correctOptionId;
                    const userPicked = opt.id === chosenId;
                    return (
                      <div
                        key={opt.id}
                        className={`review-option ${correctOpt ? "is-correct" : ""} ${
                          userPicked && !correctOpt ? "is-wrong" : ""
                        }`}
                      >
                        <strong>{letter})</strong> {opt.text}
                      </div>
                    );
                  })}
                </div>

                <div className="explanation-panel">
                  <p className="explanation-text">{q.explanation}</p>
                  {q.reviewNote && (
                    <div className="review-callout">
                      <AlertTriangle size={15} aria-hidden="true" />
                      <span>{q.reviewNote}</span>
                    </div>
                  )}
                  {topic && (
                    <div className="explanation-links">
                      <Link to={`/modules/${topic.moduleId}/${topic.slug}`} className="text-link">
                        Study topic: {topic.number} {topic.title} →
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
