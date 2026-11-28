import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { StudyProvider } from "./context/StudyContext";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { ModulesPage } from "./pages/ModulesPage";
import { PastPapersPage } from "./pages/PastPapersPage";
import { MockExamPage } from "./pages/MockExamPage";
import { FlashcardsPage } from "./pages/FlashcardsPage";
import { GlossaryPage } from "./pages/GlossaryPage";
import { SourcesPage } from "./pages/SourcesPage";

const NotFoundPage: React.FC = () => (
  <div className="card empty-state">
    <h1>Page not found</h1>
    <p>That study route does not exist.</p>
    <Link to="/" className="btn primary">
      Return to Study Dashboard
    </Link>
  </div>
);

export const App: React.FC = () => {
  return (
    <StudyProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/modules" element={<ModulesPage />} />
            <Route path="/modules/:moduleId" element={<ModulesPage />} />
            <Route path="/modules/:moduleId/:topicSlug" element={<ModulesPage />} />
            <Route path="/past-papers" element={<PastPapersPage />} />
            <Route path="/mock-exam" element={<MockExamPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </StudyProvider>
  );
};

export default App;
