import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, FileText, Hash, Search, X } from "lucide-react";
import { TOPICS } from "../data/topics";
import { GLOSSARY_TERMS } from "../data/glossary";
import { PAST_QUESTIONS } from "../data/pastQuestions";
import { PRACTICE_QUESTIONS } from "../data/practiceQuestions";
import { MODULES } from "../data/modules";
import { useStudy } from "../context/StudyContext";
import { t } from "../data/i18n";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  kind: "topic" | "glossary" | "question";
  title: string;
  subtitle: string;
  path: string;
  badge: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { state } = useStudy();

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allHits = useMemo<SearchHit[]>(() => {
    const topicHits: SearchHit[] = TOPICS.map((topic) => {
      const mod = MODULES.find((m) => m.id === topic.moduleId);
      return {
        id: topic.id,
        kind: "topic",
        title: `${topic.number} ${topic.title}`,
        subtitle: topic.summary,
        path: `/modules/${topic.moduleId}/${topic.slug}`,
        badge: mod ? `Module ${mod.number}` : "Topic"
      };
    });

    const glossaryHits: SearchHit[] = GLOSSARY_TERMS.map((term) => ({
      id: term.id,
      kind: "glossary",
      title: term.term,
      subtitle: term.definition,
      path: `/glossary?q=${encodeURIComponent(term.term)}`,
      badge: "Glossary"
    }));

    const questionHits: SearchHit[] = [...PAST_QUESTIONS, ...PRACTICE_QUESTIONS].map((q) => {
      const serA = q.seriesAppearances?.find((s) => s.series === "A");
      const label =
        q.origin === "past-paper" && serA
          ? `Past Paper A${serA.questionNumber}`
          : "Practice Q";
      return {
        id: q.id,
        kind: "question",
        title: q.stem.split("\n")[0],
        subtitle: q.explanation,
        path: q.origin === "past-paper" ? `/past-papers?qId=${q.id}` : `/mock-exam`,
        badge: label
      };
    });

    return [...topicHits, ...glossaryHits, ...questionHits];
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return allHits.slice(0, 8);
    }
    return allHits
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.badge.toLowerCase().includes(trimmed)
      )
      .slice(0, 14);
  }, [allHits, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleSelect = (hit: SearchHit) => {
    navigate(hit.path);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Global search" onClick={onClose}>
      <div className="command-dialog" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="command-input-row">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(state.language, "searchPlaceholder")}
            aria-label={t(state.language, "searchPlaceholder")}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <div className="command-results" role="listbox">
          {results.length === 0 ? (
            <div className="empty-state compact">
              <p>No matching topics, glossary terms, or questions found for &ldquo;{query}&rdquo;.</p>
            </div>
          ) : (
            results.map((hit, idx) => (
              <button
                key={`${hit.kind}-${hit.id}`}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`command-hit ${idx === activeIndex ? "is-active" : ""}`}
                onClick={() => handleSelect(hit)}
              >
                <span className="command-hit-icon" aria-hidden="true">
                  {hit.kind === "topic" && <BookOpen size={16} />}
                  {hit.kind === "glossary" && <Hash size={16} />}
                  {hit.kind === "question" && <FileText size={16} />}
                </span>
                <span className="command-hit-body">
                  <span className="command-hit-title">{hit.title}</span>
                  <span className="command-hit-sub">{hit.subtitle}</span>
                </span>
                <span className="pill-badge neutral">{hit.badge}</span>
              </button>
            ))
          )}
        </div>

        <div className="command-footer">
          <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
        </div>
      </div>
    </div>
  );
};
