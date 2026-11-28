import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Bookmark, ExternalLink, RotateCcw, Search } from "lucide-react";
import { GLOSSARY_TERMS } from "../data/glossary";
import { MODULES } from "../data/modules";
import { getTopicById } from "../data/topics";
import { ModuleId } from "../types/content";
import { useStudy } from "../context/StudyContext";

export const GlossaryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, toggleBookmark, isBookmarked } = useStudy();
  const isMl = state.language === "ml";

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [moduleFilter, setModuleFilter] = useState<"all" | ModuleId>("all");
  const [activeLetter, setActiveLetter] = useState<string>("ALL");

  const sortedTerms = useMemo(
    () => [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term)),
    []
  );

  const availableLetters = useMemo(() => {
    const letters = new Set(sortedTerms.map((item) => item.term[0].toUpperCase()));
    return ["ALL", ...Array.from(letters).sort()];
  }, [sortedTerms]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedTerms.filter((item) => {
      if (moduleFilter !== "all" && item.moduleId !== moduleFilter) return false;
      if (activeLetter !== "ALL" && item.term[0].toUpperCase() !== activeLetter) return false;
      if (q) {
        const hay = `${item.term} ${item.termMl} ${item.definition} ${item.definitionMl}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeLetter, moduleFilter, query, sortedTerms]);

  const resetAll = () => {
    setQuery("");
    setModuleFilter("all");
    setActiveLetter("ALL");
    if (searchParams.get("q")) setSearchParams({});
  };

  return (
    <div className="page-stack">
      <header className="card page-header">
        <div className="section-header-row">
          <div>
            <span className="pill-badge primary">{GLOSSARY_TERMS.length} Marketing Terms</span>
            <h1>Alphabetical Glossary</h1>
            <p className="muted-sm">
              Quick lookup of core marketing definitions and exam terms, each linked directly to its study module and topic.
            </p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="input-with-icon filter-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms or definitions..."
              aria-label="Search glossary terms"
            />
          </div>

          <select
            aria-label="Filter glossary by module"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value as "all" | ModuleId)}
          >
            <option value="all">All Modules</option>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.number}: {m.title}
              </option>
            ))}
          </select>

          {(query || moduleFilter !== "all" || activeLetter !== "ALL") && (
            <button type="button" className="btn ghost" onClick={resetAll}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="alpha-bar" role="group" aria-label="Filter alphabetically">
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              className={`alpha-btn ${activeLetter === letter ? "is-active" : ""}`}
              onClick={() => setActiveLetter(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      </header>

      {filteredTerms.length === 0 ? (
        <div className="card empty-state">
          <p>No glossary entries match your current filter.</p>
          <button type="button" className="btn secondary" onClick={resetAll}>
            Show all terms
          </button>
        </div>
      ) : (
        <div className="glossary-grid">
          {filteredTerms.map((item) => {
            const mod = MODULES.find((m) => m.id === item.moduleId);
            const topic = getTopicById(item.topicId);
            const saved = isBookmarked(item.id, "glossary");

            return (
              <article key={item.id} className="card glossary-card">
                <div className="glossary-top">
                  <div>
                    <h2>{item.term}</h2>
                    {isMl && <p className="muted-xs">{item.termMl}</p>}
                  </div>
                  <button
                    type="button"
                    className={`icon-pill-btn ${saved ? "is-saved" : ""}`}
                    onClick={() =>
                      toggleBookmark({
                        id: item.id,
                        type: "glossary",
                        title: item.term,
                        subtitle: mod ? `Module ${mod.number}` : "Glossary",
                        path: `/glossary?q=${encodeURIComponent(item.term)}`
                      })
                    }
                    aria-label={saved ? `Remove ${item.term} bookmark` : `Bookmark ${item.term}`}
                  >
                    <Bookmark size={14} aria-hidden="true" />
                  </button>
                </div>

                <p className="glossary-def">{item.definition}</p>
                {isMl && <p className="glossary-def-ml">{item.definitionMl}</p>}

                <div className="glossary-footer">
                  <span className="pill-badge neutral">{item.sourceRef}</span>
                  {topic && (
                    <Link to={`/modules/${topic.moduleId}/${topic.slug}`} className="text-link">
                      <span>
                        Module {mod?.number} · {topic.number}
                      </span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
