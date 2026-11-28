import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { StudyShell } from "./components/StudyShell";
import { OverviewPage } from "./pages/OverviewPage";
import { ModulesListPage } from "./pages/ModulesListPage";
import { ModuleReaderPage } from "./pages/ModuleReaderPage";
import { RevisionPage } from "./pages/RevisionPage";
import { QuizPage } from "./pages/QuizPage";
import { SyllabusPage } from "./pages/SyllabusPage";

const NotFoundPage: React.FC = () => {
  const { pick } = useLanguage();
  return (
    <div className="teacher-empty page-enter">
      <p className="eyebrow">404</p>
      <h1>{pick("Page not found", "പേജ് കണ്ടെത്തിയില്ല")}</h1>
      <p className="teacher-desc">
        {pick("That study route does not exist.", "ഈ പഠന പേജ് നിലവിലില്ല.")}
      </p>
      <Link to="/" className="primary-link" style={{ marginTop: "24px" }}>
        {pick("Return to overview", "ആമുഖത്തിലേക്ക് മടങ്ങുക")}
      </Link>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <StudyShell>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/modules" element={<ModulesListPage />} />
            <Route path="/modules/:id" element={<ModuleReaderPage />} />
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </StudyShell>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
