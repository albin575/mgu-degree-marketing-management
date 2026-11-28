import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, BookOpen, FileCheck2, Info, ShieldCheck, Trash2 } from "lucide-react";
import { PAST_QUESTIONS } from "../data/pastQuestions";
import { useStudy } from "../context/StudyContext";

export const SourcesPage: React.FC = () => {
  const { clearAllProgress } = useStudy();
  const [confirmClear, setConfirmClear] = useState(false);

  const flaggedQuestions = PAST_QUESTIONS.filter((q) => q.reviewStatus !== "verified");

  return (
    <div className="page-stack">
      <header className="card page-header">
        <span className="pill-badge primary">Academic Integrity &amp; Provenance</span>
        <h1>Sources &amp; About This Study Resource</h1>
        <p className="muted-sm">
          Student learning resource; not an official university website. This application contains no university logos,
          official endorsements, fabricated syllabus outcomes, or hosted PDF files.
        </p>
      </header>

      <div className="two-col-grid">
        <section className="card">
          <div className="source-icon-title">
            <BookOpen size={20} className="forest-icon" aria-hidden="true" />
            <h2>1. Supplementary Study Notes Source</h2>
          </div>
          <p>
            <strong>Document:</strong> Marketing Management Notes for MG University MBA First Semester (63 pages,
            covering Modules 1–5).
          </p>
          <p className="muted-sm">
            <strong>Role on this site:</strong> Used strictly as <em>supplementary study notes</em> to explain core
            marketing concepts, definitions, examples, and frameworks. Because these notes are labeled for MBA First
            Semester rather than the MGU-UGP (Honours) undergraduate syllabus, they are never presented as the official
            BCom / MGU-UGP syllabus. Where the exam paper tests topics outside the MBA notes (such as Value Chain,
            Marketing 3.0/4.0, ASCI, Pop-up stores, Remarketing, and Demarketing), those concepts are clearly marked as{" "}
            <em>Exam Syllabus Bridge / Subject Knowledge</em>.
          </p>
        </section>

        <section className="card">
          <div className="source-icon-title">
            <FileCheck2 size={20} className="accent-icon" aria-hidden="true" />
            <h2>2. Question-Paper Source Material</h2>
          </div>
          <p>
            <strong>Document:</strong> QP Code <code>24900052</code> — Mahatma Gandhi University, Kottayam, First
            Semester MGU-UGP (Honours) Regular Examination, November 2024, Discipline Specific Core Course{" "}
            <code>MG1DSCBST100 — Marketing Management</code> (2024 Admission Onwards).
          </p>
          <p className="muted-sm">
            <strong>Coverage:</strong> Includes both <strong>Series A</strong> (pp. 1–9) and <strong>Series B</strong>{" "}
            (pp. 10–18). Both series contain the same 49 canonical multiple-choice questions (22 in Part A at 1 mark each;
            27 in Part B at 2 marks each) arranged in distinct sequences and option-letter orders. All original English
            wording and options are preserved verbatim.
          </p>
        </section>
      </div>

      <section className="card">
        <div className="source-icon-title">
          <ShieldCheck size={20} className="forest-icon" aria-hidden="true" />
          <h2>Source Privacy &amp; Question Origin Labeling</h2>
        </div>
        <ul className="structured-points">
          <li>
            <strong>No PDF Hosting:</strong> Neither source PDF is copied, stored, embedded, linked, or offered for
            download inside any public or deployable folder of this website.
          </li>
          <li>
            <strong>Clear Separation of Question Origins:</strong> In <em>Past Question Papers</em>, only the 49
            authentic <code>MG1DSCBST100</code> exam items appear. In <em>Mock Exam</em>, any newly generated practice
            items drawn from the supplementary notes carry a distinct{" "}
            <code>Generated Practice · Not from Past Paper</code> badge.
          </li>
          <li>
            <strong>Unofficial Malayalam Support:</strong> When toggled to Malayalam, UI labels and concise translated
            explanations serve purely as unofficial study aids; original exam stems and options stay in English.
          </li>
        </ul>
      </section>

      <section className="card">
        <div className="source-icon-title">
          <AlertTriangle size={20} className="accent-icon" aria-hidden="true" />
          <h2>Exam Questions Flagged for Academic Review ({flaggedQuestions.length})</h2>
        </div>
        <p className="muted-sm">
          Instead of guessing silently on ambiguous keys or printing errors in the source paper, the following items are
          transparently flagged with notes:
        </p>
        <ul className="structured-points">
          {flaggedQuestions.map((q) => {
            const serA = q.seriesAppearances?.find((s) => s.series === "A");
            const serB = q.seriesAppearances?.find((s) => s.series === "B");
            return (
              <li key={q.id}>
                <strong>
                  Series A Q{serA?.questionNumber} / Series B Q{serB?.questionNumber}:
                </strong>{" "}
                <span>{q.reviewNote}</span>{" "}
                <Link to={`/past-papers?qId=${q.id}`} className="inline-link">
                  Inspect question →
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card">
        <div className="source-icon-title">
          <Info size={20} className="forest-icon" aria-hidden="true" />
          <h2>Local Browser Persistence &amp; Data Reset</h2>
        </div>
        <p className="muted-sm">
          Your completed topics, bookmarks, study streak, flashcard statuses, and mock exam history are stored locally in
          your browser (<code>localStorage</code> key <code>mg1dscbst100_study_v1</code>). No sign-in is required and no
          data leaves your device.
        </p>

        {!confirmClear ? (
          <button type="button" className="btn ghost" onClick={() => setConfirmClear(true)}>
            <Trash2 size={15} aria-hidden="true" />
            <span>Reset all local study progress</span>
          </button>
        ) : (
          <div className="confirm-inline">
            <span>Clear all bookmarks, completed topics, and mock scores on this browser?</span>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                clearAllProgress();
                setConfirmClear(false);
              }}
            >
              Yes, reset progress
            </button>
            <button type="button" className="btn ghost" onClick={() => setConfirmClear(false)}>
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
