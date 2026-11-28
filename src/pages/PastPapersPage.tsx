import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, FileQuestion, Filter, RotateCcw, Search } from "lucide-react";
import { PAST_QUESTIONS } from "../data/pastQuestions";
import { MODULES } from "../data/modules";
import { DifficultyLevel, ExamSeries, ModuleId, QuestionType } from "../types/content";
import { QuestionCard } from "../components/QuestionCard";
import { useStudy } from "../context/StudyContext";

export const PastPapersPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state } = useStudy();
  const qIdFocus = searchParams.get("qId") ?? "";

  const [activeSeries, setActiveSeries] = useState<ExamSeries>("A");
  const [partFilter, setPartFilter] = useState<"all" | "A" | "B">("all");
  const [moduleFilter, setModuleFilter] = useState<"all" | ModuleId>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | QuestionType>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | DifficultyLevel>("all");
  const [reviewOnly, setReviewOnly] = useState(false);
  const [query, setQuery] = useState("");

  const filteredQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PAST_QUESTIONS.filter((item) => {
      if (qIdFocus && item.id !== qIdFocus) return false;
      if (partFilter !== "all" && item.part !== partFilter) return false;
      if (moduleFilter !== "all" && item.moduleId !== moduleFilter) return false;
      if (typeFilter !== "all" && item.questionType !== typeFilter) return false;
      if (difficultyFilter !== "all" && item.difficulty !== difficultyFilter) return false;
      if (reviewOnly && item.reviewStatus === "verified") return false;
      if (q) {
        const hay = `${item.stem} ${item.options.map((o) => o.text).join(" ")} ${item.explanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const numA = a.seriesAppearances?.find((s) => s.series === activeSeries)?.questionNumber ?? 999;
      const numB = b.seriesAppearances?.find((s) => s.series === activeSeries)?.questionNumber ?? 999;
      return numA - numB;
    });
  }, [activeSeries, difficultyFilter, moduleFilter, partFilter, qIdFocus, query, reviewOnly, typeFilter]);

  const answeredInPaper = Object.keys(state.paperAnswers).filter(
    (id) => id.startsWith("q-24900052-") && state.paperAnswers[id]?.revealed
  ).length;
  const reviewFlagCount = PAST_QUESTIONS.filter((q) => q.reviewStatus !== "verified").length;

  const clearFilters = () => {
    setPartFilter("all");
    setModuleFilter("all");
    setTypeFilter("all");
    setDifficultyFilter("all");
    setReviewOnly(false);
    setQuery("");
    if (qIdFocus) setSearchParams({});
  };

  return (
    <div className="page-stack">
      <header className="page-header card">
        <div className="section-header-row">
          <div>
            <div className="hero-kicker-row">
              <span className="pill-badge primary">QP Code 24900052</span>
              <span className="pill-badge neutral">Series A &amp; Series B · Nov 2024</span>
            </div>
            <h1>Past Question Papers — MG1DSCBST100</h1>
            <p className="muted-sm">
              Original questions from Mahatma Gandhi University First Semester MGU-UGP (Honours) Regular Examination,
              November 2024 (2024 admission onwards). Duration: 1 Hour · Max Marks: 70 (Part A: 20×1 · Part B: 25×2).
            </p>
          </div>
          <div className="paper-score-pill">
            <FileQuestion size={18} aria-hidden="true" />
            <div>
              <strong>
                {answeredInPaper}/{PAST_QUESTIONS.length}
              </strong>
              <span>checked</span>
            </div>
          </div>
        </div>

        <div className="series-bar">
          <div className="segmented-control" role="group" aria-label="Select question paper series">
            <button
              type="button"
              className={`seg-btn ${activeSeries === "A" ? "is-active" : ""}`}
              onClick={() => setActiveSeries("A")}
              aria-pressed={activeSeries === "A"}
            >
              Series A (Q1–Q49)
            </button>
            <button
              type="button"
              className={`seg-btn ${activeSeries === "B" ? "is-active" : ""}`}
              onClick={() => setActiveSeries("B")}
              aria-pressed={activeSeries === "B"}
            >
              Series B (Q1–Q49)
            </button>
          </div>
          <p className="muted-xs">
            Both series contain the same 49 canonical questions in different order and option letter permutations.
            Switching series preserves the exact printed question numbering and option sequence.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="filter-bar">
          <div className="input-with-icon filter-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search question text or options..."
              aria-label="Search past paper questions"
            />
          </div>

          <select
            aria-label="Filter by exam part"
            value={partFilter}
            onChange={(e) => setPartFilter(e.target.value as "all" | "A" | "B")}
          >
            <option value="all">All Parts (49 Qs)</option>
            <option value="A">Part A · 1 mark (22 Qs)</option>
            <option value="B">Part B · 2 marks (27 Qs)</option>
          </select>

          <select
            aria-label="Filter by module"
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

          <select
            aria-label="Filter by question type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "all" | QuestionType)}
          >
            <option value="all">All Question Types</option>
            <option value="direct">Direct MCQ</option>
            <option value="assertion-reason">Assertion &amp; Reason</option>
            <option value="statement">Statement I / II</option>
            <option value="match">Match the Following</option>
          </select>

          <select
            aria-label="Filter by difficulty (learning domain)"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as "all" | DifficultyLevel)}
          >
            <option value="all">All Difficulty Levels</option>
            <option value="Foundational">Foundational [K]</option>
            <option value="Intermediate">Intermediate [U]</option>
            <option value="Analytical">Analytical [A / An]</option>
          </select>

          <button
            type="button"
            className={`btn ghost ${reviewOnly ? "is-saved" : ""}`}
            onClick={() => setReviewOnly((v) => !v)}
            aria-pressed={reviewOnly}
          >
            <AlertTriangle size={15} aria-hidden="true" />
            <span>Flagged ({reviewFlagCount})</span>
          </button>

          {(partFilter !== "all" ||
            moduleFilter !== "all" ||
            typeFilter !== "all" ||
            difficultyFilter !== "all" ||
            reviewOnly ||
            query ||
            qIdFocus) && (
            <button type="button" className="btn ghost" onClick={clearFilters}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="filter-summary-row">
          <span className="muted-xs">
            <Filter size={13} aria-hidden="true" /> Showing {filteredQuestions.length} of {PAST_QUESTIONS.length} past-paper
            questions in Series {activeSeries}
          </span>
        </div>
      </header>

      {filteredQuestions.length === 0 ? (
        <div className="card empty-state">
          <p>No past-paper questions match your current filters.</p>
          <button type="button" className="btn secondary" onClick={clearFilters}>
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="questions-stack">
          {filteredQuestions.map((q) => (
            <QuestionCard key={q.id} question={q} activeSeries={activeSeries} />
          ))}
        </div>
      )}
    </div>
  );
};
