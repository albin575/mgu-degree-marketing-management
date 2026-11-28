import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Bookmark, CheckCircle2, ExternalLink, RotateCcw, XCircle } from "lucide-react";
import { ExamSeries, QuestionRecord } from "../types/content";
import { useStudy } from "../context/StudyContext";
import { getTopicById } from "../data/topics";
import { MODULES } from "../data/modules";
import { t } from "../data/i18n";

interface QuestionCardProps {
  question: QuestionRecord;
  activeSeries: ExamSeries;
  displayNumber?: number;
}

const OPTION_LETTERS: Array<"a" | "b" | "c" | "d"> = ["a", "b", "c", "d"];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  activeSeries,
  displayNumber
}) => {
  const { state, recordPaperAnswer, resetPaperAnswer, toggleBookmark, isBookmarked } = useStudy();
  const saved = state.paperAnswers[question.id];
  const selectedId = saved?.selectedOptionId ?? "";
  const revealed = saved?.revealed ?? false;

  const seriesMeta = question.seriesAppearances?.find((s) => s.series === activeSeries);
  const otherSeriesMeta = question.seriesAppearances?.find((s) => s.series !== activeSeries);

  const orderedOptions = seriesMeta
    ? OPTION_LETTERS.map((letter) => {
        const canonicalId = seriesMeta.optionMap[letter];
        const opt = question.options.find((o) => o.id === canonicalId);
        return { letter, id: canonicalId, text: opt?.text ?? "" };
      })
    : question.options.map((opt, idx) => ({
        letter: OPTION_LETTERS[idx] ?? "a",
        id: opt.id,
        text: opt.text
      }));

  const relatedTopic = question.relatedTopicId ? getTopicById(question.relatedTopicId) : undefined;
  const mod = MODULES.find((m) => m.id === question.moduleId);
  const bookmarked = isBookmarked(question.id, "question");

  const qNum = seriesMeta?.questionNumber ?? displayNumber ?? 1;
  const stemLines = question.stem.split("\n");

  const handleSelectOption = (optionId: string) => {
    if (revealed) return;
    recordPaperAnswer(question.id, optionId, false);
  };

  const handleReveal = () => {
    if (!selectedId) return;
    recordPaperAnswer(
      question.id,
      selectedId,
      true,
      `Series ${activeSeries} · Q${qNum} (${question.part})`
    );
  };

  return (
    <article className="card question-card" id={question.id}>
      <div className="question-meta-row">
        <div className="question-badges">
          <span className="pill-badge primary">
            {question.origin === "past-paper"
              ? `Series ${activeSeries} · Q${qNum}`
              : `Practice Q${qNum}`}
          </span>
          {otherSeriesMeta && (
            <span className="pill-badge neutral" title="Cross-reference in alternate series">
              Series {otherSeriesMeta.series} Q{otherSeriesMeta.questionNumber}
            </span>
          )}
          <span className="pill-badge neutral">
            Part {question.part} · {question.marks} {question.marks === 1 ? "mark" : "marks"}
          </span>
          <span className="pill-badge neutral">
            [{question.learningDomain}] · CO {question.courseOutcomes.join(", ")}
          </span>
          <span className="pill-badge neutral">{question.difficulty}</span>
          {question.reviewStatus !== "verified" && (
            <span className="pill-badge warning">
              <AlertTriangle size={13} aria-hidden="true" />
              {question.reviewStatus === "review-ambiguous"
                ? t(state.language, "flaggedForReview")
                : "Source misprint noted"}
            </span>
          )}
        </div>

        <button
          type="button"
          className={`icon-pill-btn ${bookmarked ? "is-saved" : ""}`}
          onClick={() =>
            toggleBookmark({
              id: question.id,
              type: "question",
              title: `Series ${activeSeries} Q${qNum}: ${stemLines[0].slice(0, 72)}`,
              subtitle: mod ? `Module ${mod.number}: ${mod.title}` : "Past Paper",
              path: `/past-papers?qId=${question.id}`
            })
          }
          aria-pressed={bookmarked}
        >
          <Bookmark size={15} aria-hidden="true" />
          <span>{bookmarked ? t(state.language, "bookmarked") : t(state.language, "bookmark")}</span>
        </button>
      </div>

      <div className="question-origin-line">
        <span className={`origin-tag ${question.origin}`}>
          {question.origin === "past-paper"
            ? t(state.language, "pastPaperBadge")
            : t(state.language, "practiceBadge")}
        </span>
        {mod && (
          <span className="muted-sm">
            Module {mod.number}: {mod.title}
          </span>
        )}
      </div>

      <div className="question-stem" lang="en">
        {stemLines.map((line, i) => (
          <p key={i} className={i === 0 ? "stem-lead" : "stem-sub"}>
            {line}
          </p>
        ))}
      </div>

      <div className="options-grid" role="radiogroup" aria-label={`Options for question ${qNum}`}>
        {orderedOptions.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isCorrect = question.correctOptionId === opt.id;
          let stateClass = "";
          if (revealed) {
            if (isCorrect) stateClass = "is-correct";
            else if (isSelected && !isCorrect) stateClass = "is-wrong";
          } else if (isSelected) {
            stateClass = "is-selected";
          }

          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={revealed}
              className={`option-btn ${stateClass}`}
              onClick={() => handleSelectOption(opt.id)}
              lang="en"
            >
              <span className="option-letter">{opt.letter})</span>
              <span className="option-text">{opt.text}</span>
              {revealed && isCorrect && (
                <CheckCircle2 size={18} className="option-status-icon" aria-label="Correct option" />
              )}
              {revealed && isSelected && !isCorrect && (
                <XCircle size={18} className="option-status-icon" aria-label="Incorrect selection" />
              )}
            </button>
          );
        })}
      </div>

      <div className="question-actions">
        {!revealed ? (
          <button
            type="button"
            className="btn primary"
            disabled={!selectedId}
            onClick={handleReveal}
          >
            {t(state.language, "revealAnswer")}
          </button>
        ) : (
          <button
            type="button"
            className="btn ghost"
            onClick={() => resetPaperAnswer(question.id)}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Try again
          </button>
        )}
        {!revealed && !selectedId && (
          <span className="muted-sm">Select an option first to check your answer.</span>
        )}
      </div>

      {revealed && (
        <div className="explanation-panel">
          <div className="explanation-header">
            <strong>
              {selectedId === question.correctOptionId
                ? "Correct"
                : "Review explanation"}
            </strong>
            <span className="pill-badge neutral">
              {question.sourceMeta.crossCheck === "notes-supported"
                ? `Cross-checked: ${question.sourceMeta.notePages}`
                : question.sourceMeta.crossCheck === "mixed"
                ? `Notes (${question.sourceMeta.notePages}) + Subject Knowledge`
                : "Subject Knowledge (beyond MBA notes)"}
            </span>
          </div>
          <p className="explanation-text">{question.explanation}</p>
          {state.language === "ml" && (
            <p className="explanation-ml">
              <strong>മലയാളം (അനൗദ്യോഗിക സഹായി):</strong> {question.explanationMl}
            </p>
          )}
          {question.reviewNote && (
            <div className="review-callout">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{question.reviewNote}</span>
            </div>
          )}
          {relatedTopic && (
            <div className="explanation-links">
              <Link to={`/modules/${relatedTopic.moduleId}/${relatedTopic.slug}`} className="text-link">
                <span>
                  Review related topic: {relatedTopic.number} {relatedTopic.title}
                </span>
                <ExternalLink size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
