import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileQuestion,
  Flame,
  Info,
  Layers,
  Play,
  Sparkles,
  Trash2
} from "lucide-react";
import { MODULES } from "../data/modules";
import { TOPICS } from "../data/topics";
import { PAST_QUESTIONS } from "../data/pastQuestions";
import { FLASHCARDS } from "../data/flashcards";
import { GLOSSARY_TERMS } from "../data/glossary";
import { useStudy } from "../context/StudyContext";
import { t } from "../data/i18n";

export const DashboardPage: React.FC = () => {
  const { state, streakDays, toggleBookmark } = useStudy();
  const isMl = state.language === "ml";

  const totalTopics = TOPICS.length;
  const completedCount = state.completedTopicIds.length;
  const overallPercent = Math.round((completedCount / totalTopics) * 100);

  const answeredPaperCount = Object.values(state.paperAnswers).filter((a) => a.revealed).length;
  const masteredCardsCount = Object.values(state.flashcardStatus).filter((s) => s === "known").length;

  const continueTarget = state.lastVisited ?? {
    path: `/modules/${TOPICS[0].moduleId}/${TOPICS[0].slug}`,
    title: `${TOPICS[0].number} ${TOPICS[0].title}`,
    subtitle: "Module 1: Introduction to Marketing",
    updatedAt: ""
  };

  return (
    <div className="page-stack">
      {/* Hero & Primary CTA */}
      <section className="hero-card">
        <div className="hero-main">
          <div className="hero-kicker-row">
            <span className="pill-badge primary">MG1DSCBST100</span>
            <span className="pill-badge neutral">MGU-UGP (Honours) · Marketing Management</span>
          </div>
          <h1 className="hero-title">
            {isMl ? "മാർക്കറ്റിംഗ് മാനേജ്‌മെന്റ് പഠന സഹായി" : "Marketing Management Study Companion"}
          </h1>
          <p className="hero-subtitle">
            {isMl
              ? "5 പഠന മൊഡ്യൂളുകൾ, നവംബർ 2024 മുൻ ചോദ്യപേപ്പറുകൾ (സീരീസ് A & B), മോക്ക് പരീക്ഷകൾ, ഫ്ലാഷ്കാർഡുകൾ, പദാവലി എന്നിവ ഒരിടത്ത്."
              : "Structured study companion combining five supplementary concept modules with the MG1DSCBST100 November 2024 question paper (Series A & B), timed mock exams, flashcards, and glossary."}
          </p>

          <div className="hero-actions">
            <Link to="/mock-exam?preset=quick10" className="btn primary lg">
              <Play size={17} aria-hidden="true" />
              <span>{t(state.language, "start10Q")}</span>
            </Link>
            <Link to={continueTarget.path} className="btn secondary lg">
              <span>{t(state.language, "continueStudying")}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="hero-disclaimer">
            <Info size={14} aria-hidden="true" />
            <span>{t(state.language, "disclaimerShort")}</span>
          </p>
        </div>

        <aside className="continue-panel" aria-label={t(state.language, "continueStudying")}>
          <div className="continue-label">
            <Clock size={15} aria-hidden="true" />
            <span>{state.lastVisited ? "Continue where you left off" : "Recommended starting point"}</span>
          </div>
          <h2 className="continue-title">{continueTarget.title}</h2>
          <p className="muted-sm">{continueTarget.subtitle}</p>

          <div className="stat-strip">
            <div className="mini-stat">
              <Flame size={16} aria-hidden="true" className="accent-icon" />
              <div>
                <strong>{streakDays}</strong>
                <span>{t(state.language, "daysActive")}</span>
              </div>
            </div>
            <div className="mini-stat">
              <CheckCircle2 size={16} aria-hidden="true" className="forest-icon" />
              <div>
                <strong>
                  {completedCount}/{totalTopics}
                </strong>
                <span>topics done</span>
              </div>
            </div>
            <div className="mini-stat">
              <FileQuestion size={16} aria-hidden="true" className="forest-icon" />
              <div>
                <strong>
                  {answeredPaperCount}/{PAST_QUESTIONS.length}
                </strong>
                <span>paper Qs</span>
              </div>
            </div>
          </div>

          <Link to={continueTarget.path} className="btn ghost full-width">
            <span>Open study view</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </section>

      {/* Quick Navigation Tiles */}
      <section aria-label="Study tools">
        <div className="quick-grid">
          <Link to="/modules" className="quick-tile">
            <BookOpen size={20} className="forest-icon" aria-hidden="true" />
            <div>
              <strong>{t(state.language, "navModules")}</strong>
              <span>5 modules · {totalTopics} topics</span>
            </div>
          </Link>
          <Link to="/past-papers" className="quick-tile">
            <FileQuestion size={20} className="accent-icon" aria-hidden="true" />
            <div>
              <strong>{t(state.language, "navPapers")}</strong>
              <span>Series A &amp; B · {PAST_QUESTIONS.length} Qs</span>
            </div>
          </Link>
          <Link to="/mock-exam" className="quick-tile">
            <ClipboardCheck size={20} className="forest-icon" aria-hidden="true" />
            <div>
              <strong>{t(state.language, "navMock")}</strong>
              <span>Timed &amp; untimed modes</span>
            </div>
          </Link>
          <Link to="/flashcards" className="quick-tile">
            <Layers size={20} className="accent-icon" aria-hidden="true" />
            <div>
              <strong>{t(state.language, "navFlashcards")}</strong>
              <span>
                {masteredCardsCount}/{FLASHCARDS.length} mastered
              </span>
            </div>
          </Link>
          <Link to="/glossary" className="quick-tile">
            <Sparkles size={20} className="forest-icon" aria-hidden="true" />
            <div>
              <strong>{t(state.language, "navGlossary")}</strong>
              <span>{GLOSSARY_TERMS.length} key terms A–Z</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Module Completion Overview */}
      <section className="card">
        <div className="section-header-row">
          <div>
            <h2>{t(state.language, "moduleCompletion")}</h2>
            <p className="muted-sm">
              Supplementary MBA notes organized into five modules and mapped to MG1DSCBST100 exam topics.
            </p>
          </div>
          <span className="pill-badge primary">{overallPercent}% complete</span>
        </div>

        <div className="module-progress-grid">
          {MODULES.map((mod) => {
            const modTopics = TOPICS.filter((tp) => tp.moduleId === mod.id);
            const modDone = modTopics.filter((tp) => state.completedTopicIds.includes(tp.id)).length;
            const pct = modTopics.length ? Math.round((modDone / modTopics.length) * 100) : 0;
            const firstTopic = modTopics[0];
            return (
              <Link
                key={mod.id}
                to={firstTopic ? `/modules/${mod.id}/${firstTopic.slug}` : `/modules/${mod.id}`}
                className="module-progress-card"
              >
                <div className="module-progress-top">
                  <span className="module-num">Module {mod.number}</span>
                  <span className="muted-sm">
                    {modDone}/{modTopics.length} topics
                  </span>
                </div>
                <h3>{isMl ? mod.titleMl : mod.title}</h3>
                <p className="muted-sm">{isMl ? mod.subtitleMl : mod.subtitle}</p>
                <div className="progress-track" aria-hidden="true">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Two-column: Recent Activity + Saved Bookmarks */}
      <div className="two-col-grid">
        <section className="card">
          <div className="section-header-row">
            <h2>{t(state.language, "recentActivity")}</h2>
            {state.quizHistory.length > 0 && (
              <span className="pill-badge neutral">{state.quizHistory.length} mock(s)</span>
            )}
          </div>
          {state.recentActivity.length === 0 ? (
            <div className="empty-state">
              <p>{t(state.language, "noActivity")}</p>
            </div>
          ) : (
            <ul className="activity-list">
              {state.recentActivity.slice(0, 6).map((act) => (
                <li key={act.id} className="activity-item">
                  <Link to={act.path} className="activity-link">
                    <strong>{act.title}</strong>
                    <span className="muted-sm">{act.detail}</span>
                  </Link>
                  <time className="muted-xs" dateTime={act.timestamp}>
                    {new Date(act.timestamp).toLocaleDateString()}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="section-header-row">
            <h2>{t(state.language, "savedBookmarks")}</h2>
            <span className="pill-badge neutral">{state.bookmarks.length} saved</span>
          </div>
          {state.bookmarks.length === 0 ? (
            <div className="empty-state">
              <p>{t(state.language, "noBookmarks")}</p>
            </div>
          ) : (
            <ul className="bookmark-list">
              {state.bookmarks.slice(0, 6).map((bm) => (
                <li key={`${bm.type}-${bm.id}`} className="bookmark-item">
                  <Link to={bm.path} className="bookmark-link">
                    <span className="bookmark-title">
                      <Bookmark size={14} aria-hidden="true" />
                      {bm.title}
                    </span>
                    {bm.subtitle && <span className="muted-xs">{bm.subtitle}</span>}
                  </Link>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => toggleBookmark({ id: bm.id, type: bm.type, title: bm.title, path: bm.path })}
                    aria-label={`Remove ${bm.title} from bookmarks`}
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
