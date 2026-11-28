import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  BookOpen,
  ClipboardCheck,
  FileQuestion,
  GraduationCap,
  Home,
  Info,
  Layers,
  Menu,
  Search,
  Sparkles,
  X
} from "lucide-react";
import { useStudy } from "../context/StudyContext";
import { t } from "../data/i18n";
import { CommandPalette } from "./CommandPalette";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { state, setLanguage, storageError, toast } = useStudy();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "/" && !isInput && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const navItems = [
    { to: "/", label: t(state.language, "navDashboard"), icon: Home, end: true },
    { to: "/modules", label: t(state.language, "navModules"), icon: BookOpen },
    { to: "/past-papers", label: t(state.language, "navPapers"), icon: FileQuestion },
    { to: "/mock-exam", label: t(state.language, "navMock"), icon: ClipboardCheck },
    { to: "/flashcards", label: t(state.language, "navFlashcards"), icon: Layers },
    { to: "/glossary", label: t(state.language, "navGlossary"), icon: Sparkles },
    { to: "/sources", label: t(state.language, "navSources"), icon: Info }
  ];

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <div className="header-left">
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <Link to="/" className="brand-link" onClick={() => setMobileMenuOpen(false)}>
              <span className="brand-mark" aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <span className="brand-copy">
                <span className="brand-title">{t(state.language, "brandTitle")}</span>
                <span className="brand-sub">{t(state.language, "brandCourse")}</span>
              </span>
            </Link>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
            >
              <Search size={16} aria-hidden="true" />
              <span className="search-trigger-text">{t(state.language, "searchPlaceholder")}</span>
              <kbd className="kbd-chip">{t(state.language, "searchShortcut")}</kbd>
            </button>

            <div className="lang-toggle" role="group" aria-label="Interface language">
              <button
                type="button"
                className={`lang-btn ${state.language === "en" ? "is-active" : ""}`}
                onClick={() => setLanguage("en")}
                aria-pressed={state.language === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${state.language === "ml" ? "is-active" : ""}`}
                onClick={() => setLanguage("ml")}
                aria-pressed={state.language === "ml"}
              >
                മലയാളം
              </button>
            </div>
          </div>
        </div>

        <nav className={`primary-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
          <div className="nav-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </header>

      {state.language === "ml" && (
        <div className="notice-strip" role="note">
          <div className="container-wide">{t(state.language, "translationNote")}</div>
        </div>
      )}

      {storageError && (
        <div className="error-banner" role="alert">
          <div className="container-wide">{storageError}</div>
        </div>
      )}

      <main id="main-content" className="main-content">
        <div className="container-wide">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="container-wide footer-inner">
          <div>
            <strong>MG1DSCBST100 · Marketing Management Study Companion</strong>
            <p className="muted-sm">{t(state.language, "disclaimerShort")}</p>
          </div>
          <div className="footer-links">
            <Link to="/sources">{t(state.language, "navSources")}</Link>
            <Link to="/past-papers">{t(state.language, "navPapers")}</Link>
            <Link to="/mock-exam">{t(state.language, "navMock")}</Link>
          </div>
        </div>
      </footer>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toast.text}
        </div>
      )}
    </div>
  );
};
