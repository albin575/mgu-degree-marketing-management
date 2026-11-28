import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  RotateCcw,
  Shuffle,
  Sparkles
} from "lucide-react";
import { FLASHCARDS } from "../data/flashcards";
import { MODULES } from "../data/modules";
import { ModuleId } from "../types/content";
import { useStudy } from "../context/StudyContext";
import { getTopicById } from "../data/topics";

export const FlashcardsPage: React.FC = () => {
  const { state, setFlashcardStatus, resetFlashcards, toggleBookmark, isBookmarked, notify } = useStudy();
  const isMl = state.language === "ml";

  const [moduleFilter, setModuleFilter] = useState<"all" | ModuleId>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "review" | "known">("all");
  const [seedOrder, setSeedOrder] = useState<string[] | null>(null);
  const [index, setIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const deck = useMemo(() => {
    const filtered = FLASHCARDS.filter((card) => {
      if (moduleFilter !== "all" && card.moduleId !== moduleFilter) return false;
      const st = state.flashcardStatus[card.id];
      if (statusFilter === "known" && st !== "known") return false;
      if (statusFilter === "review" && st === "known") return false;
      return true;
    });

    if (!seedOrder) return filtered;
    const rank = new Map(seedOrder.map((id, idx) => [id, idx]));
    return [...filtered].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [moduleFilter, seedOrder, state.flashcardStatus, statusFilter]);

  const safeIndex = deck.length ? Math.min(index, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  const knownCount = FLASHCARDS.filter((c) => state.flashcardStatus[c.id] === "known").length;
  const reviewCount = FLASHCARDS.filter((c) => state.flashcardStatus[c.id] === "review").length;

  const handleShuffle = () => {
    const ids = FLASHCARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setSeedOrder(ids);
    setIndex(0);
    setFlipped(false);
    notify("Deck shuffled");
  };

  const goTo = (nextIdx: number) => {
    if (!deck.length) return;
    setIndex((nextIdx + deck.length) % deck.length);
    setFlipped(false);
  };

  const markCard = (status: "known" | "review") => {
    if (!currentCard) return;
    setFlashcardStatus(currentCard.id, status);
    if (deck.length > 1) {
      goTo(safeIndex + 1);
    } else {
      setFlipped(false);
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setFlipped((f) => !f);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(safeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(safeIndex - 1);
    }
  };

  const currentMod = currentCard ? MODULES.find((m) => m.id === currentCard.moduleId) : undefined;
  const currentTopic = currentCard ? getTopicById(currentCard.topicId) : undefined;

  return (
    <div className="page-stack">
      <header className="card page-header">
        <div className="section-header-row">
          <div>
            <div className="hero-kicker-row">
              <span className="pill-badge primary">{FLASHCARDS.length} Active Recall Cards</span>
              <span className="pill-badge neutral">{knownCount} mastered · {reviewCount} flagged to review</span>
            </div>
            <h1>Revision Flashcards</h1>
            <p className="muted-sm">
              Key definitions, frameworks, and distinctions across all five modules. Click or press Space/Enter to flip;
              use arrow keys to step through the deck.
            </p>
          </div>
          <div className="flashcard-header-actions">
            <button type="button" className="btn secondary" onClick={handleShuffle}>
              <Shuffle size={16} aria-hidden="true" />
              <span>Shuffle</span>
            </button>
            <button type="button" className="btn ghost" onClick={resetFlashcards}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>Reset progress</span>
            </button>
          </div>
        </div>

        <div className="filter-bar">
          <select
            aria-label="Filter flashcards by module"
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value as "all" | ModuleId);
              setIndex(0);
              setFlipped(false);
            }}
          >
            <option value="all">All Modules ({FLASHCARDS.length})</option>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.number}: {m.title}
              </option>
            ))}
          </select>

          <div className="segmented-control" role="group" aria-label="Filter by mastery status">
            <button
              type="button"
              className={`seg-btn ${statusFilter === "all" ? "is-active" : ""}`}
              onClick={() => {
                setStatusFilter("all");
                setIndex(0);
                setFlipped(false);
              }}
            >
              All
            </button>
            <button
              type="button"
              className={`seg-btn ${statusFilter === "review" ? "is-active" : ""}`}
              onClick={() => {
                setStatusFilter("review");
                setIndex(0);
                setFlipped(false);
              }}
            >
              Needs Review
            </button>
            <button
              type="button"
              className={`seg-btn ${statusFilter === "known" ? "is-active" : ""}`}
              onClick={() => {
                setStatusFilter("known");
                setIndex(0);
                setFlipped(false);
              }}
            >
              Know It ({knownCount})
            </button>
          </div>
        </div>
      </header>

      {!currentCard ? (
        <div className="card empty-state">
          <p>No flashcards match this filter right now.</p>
          <button
            type="button"
            className="btn secondary"
            onClick={() => {
              setModuleFilter("all");
              setStatusFilter("all");
            }}
          >
            Show all cards
          </button>
        </div>
      ) : (
        <section className="flashcard-stage">
          <div className="flashcard-meta-bar">
            <span className="pill-badge neutral">
              Card {safeIndex + 1} of {deck.length}
            </span>
            <span className="pill-badge neutral">
              {currentMod ? `Module ${currentMod.number}` : ""} · {currentCard.category} · {currentCard.sourceRef}
            </span>
            <button
              type="button"
              className={`icon-pill-btn ${isBookmarked(currentCard.id, "flashcard") ? "is-saved" : ""}`}
              onClick={() =>
                toggleBookmark({
                  id: currentCard.id,
                  type: "flashcard",
                  title: currentCard.front,
                  subtitle: currentMod ? `Module ${currentMod.number}` : "Flashcard",
                  path: "/flashcards"
                })
              }
            >
              <Bookmark size={14} aria-hidden="true" />
              <span>{isBookmarked(currentCard.id, "flashcard") ? "Saved" : "Save"}</span>
            </button>
          </div>

          <div
            role="button"
            tabIndex={0}
            className={`flashcard-surface ${flipped ? "is-flipped" : ""}`}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={handleCardKeyDown}
            aria-label={flipped ? "Flashcard answer side, click to show prompt" : "Flashcard prompt side, click to reveal answer"}
          >
            <div className="flashcard-face">
              <span className="flashcard-side-kicker">
                {flipped ? "Answer / Key Explanation" : "Concept Prompt (Click or Space to flip)"}
              </span>

              {!flipped ? (
                <div className="flashcard-body">
                  <h2>{currentCard.front}</h2>
                  {isMl && <p className="flashcard-ml">{currentCard.frontMl}</p>}
                </div>
              ) : (
                <div className="flashcard-body">
                  <p className="flashcard-answer">{currentCard.back}</p>
                  {isMl && <p className="flashcard-ml">{currentCard.backMl}</p>}
                </div>
              )}

              {currentTopic && (
                <div className="flashcard-footer-link" onClick={(e) => e.stopPropagation()}>
                  <Link to={`/modules/${currentTopic.moduleId}/${currentTopic.slug}`} className="text-link">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>Open topic: {currentTopic.number} {currentTopic.title}</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="flashcard-controls">
            <button type="button" className="btn ghost" onClick={() => goTo(safeIndex - 1)}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flashcard-decision-group">
              <button type="button" className="btn secondary" onClick={() => markCard("review")}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Review again</span>
              </button>
              <button type="button" className="btn primary" onClick={() => markCard("known")}>
                <Check size={16} aria-hidden="true" />
                <span>Know it</span>
              </button>
            </div>

            <button type="button" className="btn ghost" onClick={() => goTo(safeIndex + 1)}>
              <span>Next</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
