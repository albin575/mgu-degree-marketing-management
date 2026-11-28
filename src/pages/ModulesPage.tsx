import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Info,
  Search
} from "lucide-react";
import { MODULES } from "../data/modules";
import { TOPICS } from "../data/topics";
import { useStudy } from "../context/StudyContext";
import { t } from "../data/i18n";
import { StudyDiagram } from "../components/StudyDiagrams";

export const ModulesPage: React.FC = () => {
  const { moduleId, topicSlug } = useParams<{ moduleId?: string; topicSlug?: string }>();
  const navigate = useNavigate();
  const {
    state,
    toggleTopicComplete,
    isTopicCompleted,
    toggleBookmark,
    isBookmarked,
    setLastVisited
  } = useStudy();
  const [tocQuery, setTocQuery] = useState("");
  const isMl = state.language === "ml";

  const activeTopic = useMemo(() => {
    if (topicSlug) {
      const bySlug = TOPICS.find((tp) => tp.slug === topicSlug && (!moduleId || tp.moduleId === moduleId));
      if (bySlug) return bySlug;
    }
    if (moduleId) {
      const firstInMod = TOPICS.find((tp) => tp.moduleId === moduleId);
      if (firstInMod) return firstInMod;
    }
    return TOPICS[0];
  }, [moduleId, topicSlug]);

  const activeModule = MODULES.find((m) => m.id === activeTopic.moduleId) ?? MODULES[0];

  const currentIdx = TOPICS.findIndex((tp) => tp.id === activeTopic.id);
  const prevTopic = currentIdx > 0 ? TOPICS[currentIdx - 1] : null;
  const nextTopic = currentIdx < TOPICS.length - 1 ? TOPICS[currentIdx + 1] : null;

  useEffect(() => {
    const path = `/modules/${activeTopic.moduleId}/${activeTopic.slug}`;
    setLastVisited(
      path,
      `${activeTopic.number} ${activeTopic.title}`,
      `Module ${activeModule.number}: ${activeModule.title}`
    );
  }, [activeTopic.id, activeTopic.moduleId, activeTopic.number, activeTopic.slug, activeTopic.title, activeModule.number, activeModule.title, setLastVisited]);

  const filteredModules = useMemo(() => {
    const q = tocQuery.trim().toLowerCase();
    return MODULES.map((mod) => {
      const modTopics = TOPICS.filter((tp) => tp.moduleId === mod.id);
      if (!q) return { mod, topics: modTopics };
      const matching = modTopics.filter(
        (tp) =>
          tp.title.toLowerCase().includes(q) ||
          tp.summary.toLowerCase().includes(q) ||
          tp.sections.some(
            (s) =>
              s.heading.toLowerCase().includes(q) ||
              (s.body && s.body.toLowerCase().includes(q)) ||
              (s.points && s.points.some((p) => p.text.toLowerCase().includes(q) || (p.label && p.label.toLowerCase().includes(q))))
          )
      );
      return { mod, topics: matching };
    }).filter((group) => group.topics.length > 0);
  }, [tocQuery]);

  const completed = isTopicCompleted(activeTopic.id);
  const bookmarked = isBookmarked(activeTopic.id, "topic");
  const activePath = `/modules/${activeTopic.moduleId}/${activeTopic.slug}`;

  return (
    <div className="modules-layout">
      {/* Left Sidebar Table of Contents */}
      <aside className="toc-sidebar card" aria-label={t(state.language, "tableOfContents")}>
        <div className="toc-header">
          <h2>{t(state.language, "tableOfContents")}</h2>
          <p className="muted-xs">Supplementary MBA notes · 5 modules</p>
        </div>

        <div className="input-with-icon">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={tocQuery}
            onChange={(e) => setTocQuery(e.target.value)}
            placeholder="Filter topics & concepts..."
            aria-label="Filter study topics"
          />
        </div>

        <div className="toc-groups">
          {filteredModules.length === 0 ? (
            <div className="empty-state compact">
              <p>No topics match &ldquo;{tocQuery}&rdquo;.</p>
            </div>
          ) : (
            filteredModules.map(({ mod, topics }) => (
              <div key={mod.id} className="toc-group">
                <div className="toc-module-heading">
                  <span>
                    Module {mod.number}: {isMl ? mod.titleMl : mod.title}
                  </span>
                </div>
                <ul className="toc-list">
                  {topics.map((tp) => {
                    const isCurrent = tp.id === activeTopic.id;
                    const isDone = isTopicCompleted(tp.id);
                    return (
                      <li key={tp.id}>
                        <Link
                          to={`/modules/${tp.moduleId}/${tp.slug}`}
                          className={`toc-link ${isCurrent ? "is-active" : ""}`}
                        >
                          <span className="toc-status-dot" aria-hidden="true">
                            {isDone ? <CheckCircle2 size={14} className="forest-icon" /> : <Circle size={14} />}
                          </span>
                          <span>
                            {tp.number} {isMl ? tp.titleMl : tp.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Reader Column */}
      <article className="topic-reader">
        <div className="source-context-banner" role="note">
          <Info size={16} aria-hidden="true" />
          <div>
            <strong>Supplementary Study Notes</strong> — Extracted from MG University MBA First Semester notes and organized alongside{" "}
            <code>MG1DSCBST100</code> exam topics. Not an official BCom syllabus.{" "}
            <Link to="/sources" className="inline-link">Read source distinction</Link>
          </div>
        </div>

        <div className="card reader-card">
          <div className="reader-meta-top">
            <span className="pill-badge primary">
              Module {activeModule.number} · Topic {activeTopic.number}
            </span>
            <span className="pill-badge neutral">{activeTopic.sourcePages}</span>
          </div>

          <h1 className="reader-title">{activeTopic.title}</h1>
          {isMl && <p className="reader-title-ml">{activeTopic.titleMl}</p>}

          <p className="reader-summary">{activeTopic.summary}</p>
          {isMl && <p className="reader-summary-ml">{activeTopic.summaryMl}</p>}

          <div className="reader-controls">
            <button
              type="button"
              className={`btn ${completed ? "primary" : "secondary"}`}
              onClick={() => toggleTopicComplete(activeTopic.id, `${activeTopic.number} ${activeTopic.title}`, activePath)}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{completed ? t(state.language, "completed") : t(state.language, "markComplete")}</span>
            </button>

            <button
              type="button"
              className={`btn ghost ${bookmarked ? "is-saved" : ""}`}
              onClick={() =>
                toggleBookmark({
                  id: activeTopic.id,
                  type: "topic",
                  title: `${activeTopic.number} ${activeTopic.title}`,
                  subtitle: `Module ${activeModule.number}: ${activeModule.title}`,
                  path: activePath
                })
              }
            >
              <Bookmark size={16} aria-hidden="true" />
              <span>{bookmarked ? t(state.language, "bookmarked") : t(state.language, "bookmark")}</span>
            </button>
          </div>

          {/* Definitions */}
          {activeTopic.definitions.length > 0 && (
            <section className="reader-block" aria-label="Core definitions">
              <h2>Key Definitions</h2>
              <div className="quotes-grid">
                {activeTopic.definitions.map((def, i) => (
                  <blockquote key={i} className="definition-quote">
                    <p>&ldquo;{def.text}&rdquo;</p>
                    <footer>— {def.author}</footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {/* Visual Diagram if available */}
          {activeTopic.diagramId && (
            <section className="reader-block" aria-label="Concept diagram">
              <StudyDiagram diagramId={activeTopic.diagramId} />
            </section>
          )}

          {/* Sections */}
          {activeTopic.sections.map((sec, sIdx) => (
            <section key={sIdx} className="reader-block">
              <h2>
                {sec.heading}
                {isMl && sec.headingMl ? <span className="sub-ml"> · {sec.headingMl}</span> : null}
              </h2>
              {sec.body && <p className="section-body">{sec.body}</p>}
              {sec.points && (
                <ul className="structured-points">
                  {sec.points.map((pt, pIdx) => (
                    <li key={pIdx}>
                      {pt.label && <strong>{pt.label}: </strong>}
                      <span>{pt.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Comparison Tables */}
          {activeTopic.comparisons &&
            activeTopic.comparisons.map((tbl, tIdx) => (
              <section key={tIdx} className="reader-block">
                <h2>{tbl.title}</h2>
                <div className="table-scroll">
                  <table className="editorial-table">
                    <thead>
                      <tr>
                        {tbl.headers.map((h) => (
                          <th key={h} scope="col">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}

          {/* Key Takeaways */}
          <section className="takeaways-box">
            <h2>Key Takeaways</h2>
            <ul>
              {activeTopic.keyTakeaways.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            {isMl && activeTopic.keyTakeawaysMl.length > 0 && (
              <div className="takeaways-ml">
                <strong>സംഗ്രഹം (അനൗദ്യോഗിക സഹായി):</strong>
                <ul>
                  {activeTopic.keyTakeawaysMl.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {activeTopic.examScopeNote && (
            <div className="exam-bridge-note">
              <strong>Past Paper Link:</strong> {activeTopic.examScopeNote}{" "}
              <Link to="/past-papers" className="inline-link">Practice these questions →</Link>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <nav className="topic-pager" aria-label="Topic navigation">
            {prevTopic ? (
              <button
                type="button"
                className="pager-btn"
                onClick={() => navigate(`/modules/${prevTopic.moduleId}/${prevTopic.slug}`)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <div>
                  <span className="muted-xs">{t(state.language, "prevTopic")}</span>
                  <strong>
                    {prevTopic.number} {prevTopic.title}
                  </strong>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                type="button"
                className="pager-btn align-right"
                onClick={() => navigate(`/modules/${nextTopic.moduleId}/${nextTopic.slug}`)}
              >
                <div>
                  <span className="muted-xs">{t(state.language, "nextTopic")}</span>
                  <strong>
                    {nextTopic.number} {nextTopic.title}
                  </strong>
                </div>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </nav>
        </div>
      </article>
    </div>
  );
};
