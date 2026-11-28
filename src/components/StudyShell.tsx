import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutGrid,
  Layers,
  Menu,
  Search,
  Sparkles,
  X,
  Zap
} from "lucide-react";
import { allTopics, modules } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

const ADMIN_INSTAGRAM = "albin___baby___";
const ADMIN_INSTAGRAM_URL = `https://www.instagram.com/${ADMIN_INSTAGRAM}/`;

function InstagramIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StudyShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { lang, setLang, pick } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  const navigation = [
    { title: pick("Overview", "ആമുഖം"), href: "/", icon: LayoutGrid },
    { title: pick("Study modules", "പഠന മൊഡ്യൂളുകൾ"), href: "/modules", icon: BookOpen },
    { title: pick("Quick revision", "വേഗത്തിലുള്ള റിവിഷൻ"), href: "/revision", icon: Zap },
    { title: pick("Practice quiz", "പരിശീലന ക്വിസ്"), href: "/quiz", icon: Layers },
    { title: pick("Syllabus", "സിലബസ്"), href: "/syllabus", icon: FileText }
  ];

  const moduleShortNames = pick(
    ["The basics", "STP & products", "Brand & pricing", "Promotion", "Teacher-specific"],
    ["അടിസ്ഥാനങ്ങൾ", "STP & ഉൽപ്പന്നം", "ബ്രാൻഡ് & വില", "പ്രൊമോഷൻ", "ടീച്ചർ-സ്പെസിഫിക്"]
  );

  const currentPage = navigation.find((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
  );

  const trimmed = query.trim().toLowerCase();
  const results = trimmed.length
    ? allTopics
        .filter((topic) =>
          `${topic.id} ${topic.title} ${topic.malayalam} ${topic.intro} ${topic.introEn}`
            .toLowerCase()
            .includes(trimmed)
        )
        .slice(0, 7)
    : [];

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!searchRef.current?.contains(event.target as Node)) setQuery("");
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div className="study-app">
      <a href="#main-content" className="skip-link">
        {pick("Skip to content", "ഉള്ളടക്കത്തിലേക്ക് പോകുക")}
      </a>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label={pick("Close navigation", "നാവിഗേഷൻ അടയ്ക്കുക")}
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside id="main-navigation" className={`sidebar${menuOpen ? " sidebar-open" : ""}`}>
        <Link to="/" className="wordmark" onClick={() => setMenuOpen(false)}>
          <span className="brand-symbol">
            <BookOpen size={23} strokeWidth={2.2} />
          </span>
          padippu<span className="brand-dot">.</span>
        </Link>
        <p className="brand-caption">
          {pick("LESS STRESS. MORE AHA.", "സമ്മർദ്ദം കുറയ്ക്കാം. എളുപ്പത്തിൽ പഠിക്കാം.")}
        </p>

        <div className="course-switch">
          <span className="course-icon">
            <GraduationCap size={21} />
          </span>
          <span>
            <strong>MG University</strong>
            <small>{pick("Degree · Marketing Management", "ഡിഗ്രി · മാർക്കറ്റിംഗ് മാനേജ്‌മെന്റ്")}</small>
          </span>
          <ChevronDown size={14} />
        </div>

        <p className="sidebar-label">{pick("YOUR STUDY SPACE", "നിങ്ങളുടെ പഠനയിടം")}</p>
        <nav aria-label={pick("Main navigation", "പ്രധാന നാവിഗേഷൻ")} className="main-nav">
          {navigation.map(({ title, href, icon: Icon }) => {
            const isActive = currentPage?.href === href;
            return (
              <Link
                key={href}
                to={href}
                onClick={() => {
                  setMenuOpen(false);
                  setQuery("");
                }}
                aria-current={isActive ? "page" : undefined}
                className={`nav-item${isActive ? " active" : ""}`}
              >
                <Icon size={18} />
                <span>{title}</span>
                {href === "/modules" && <span className="nav-count">5</span>}
                {href === "/revision" && (
                  <span className="mini-new">{pick("QUICK", "വേഗം")}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-divider" />
        <p className="sidebar-label">{pick("THE LEARNING PATH", "പഠന പാത")}</p>
        <nav aria-label={pick("Course modules", "കോഴ്സ് മൊഡ്യൂളുകൾ")} className="module-nav">
          {modules.map((module) => (
            <Link
              key={module.id}
              to={`/modules/${module.id}`}
              onClick={() => setMenuOpen(false)}
              className={pathname === `/modules/${module.id}` ? "selected" : ""}
            >
              <span className={`module-dot ${module.color}`} />
              <span>{pick(`Module ${module.id}`, `മൊഡ്യൂൾ ${module.id}`)}</span>
              <span className="module-nav-name">{moduleShortNames[module.id - 1]}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <Sparkles size={23} />
            <p>
              {pick("A little progress,", "ചെറിയ പുരോഗതി,")}
              <br />
              <strong>{pick("every single day.", "എല്ലാ ദിവസവും.")}</strong>
            </p>
            <span lang="ml">പഠിക്കാം, നമ്മുടെ സ്റ്റൈലിൽ.</span>
          </div>
          <a
            className="made-for"
            href={ADMIN_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="student-avatar">
              <InstagramIcon />
            </span>
            <span>
              @{ADMIN_INSTAGRAM}
              <small>{pick("Admin · Follow on Instagram", "അഡ്മിൻ · ഇൻസ്റ്റാഗ്രാം")}</small>
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </aside>

      <div className="app-body">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              type="button"
              className="mobile-menu icon-button"
              aria-label={pick("Open navigation", "മെനു തുറക്കുക")}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={21} />
            </button>
            <span className="breadcrumb-parent">{pick("Your classroom", "പഠനമുറി")}</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{currentPage?.title ?? pick("Study notes", "പഠന കുറിപ്പുകൾ")}</strong>
          </div>

          <div className="topbar-right">
            <div className="search-container" ref={searchRef}>
              <Search size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label={pick(
                  "Search topics in English or Malayalam",
                  "ഇംഗ്ലീഷിലോ മലയാളത്തിലോ ടോപ്പിക്കുകൾ തിരയുക"
                )}
                placeholder={pick(
                  "Search anything you want to learn...",
                  "പഠിക്കേണ്ട ആശയം തിരയുക..."
                )}
                autoComplete="off"
                aria-expanded={Boolean(query.trim())}
                aria-controls="search-results"
              />
              {query ? (
                <button
                  type="button"
                  className="search-clear"
                  aria-label={pick("Clear search", "തിരയൽ മായ്ക്കുക")}
                  onClick={() => setQuery("")}
                >
                  <X size={14} />
                </button>
              ) : (
                <span className="search-hint">{pick("Search", "തിരയുക")}</span>
              )}

              {query.trim() && (
                <div id="search-results" className="search-results">
                  <p className="eyebrow">
                    {pick(`TOPICS · ${results.length} MATCHES`, `ടോപ്പിക്കുകൾ · ${results.length} ഫലങ്ങൾ`)}
                  </p>
                  {results.length ? (
                    results.map((topic) => (
                      <Link
                        key={topic.id}
                        to={`/modules/${topic.id.split(".")[0]}?topic=${topic.id}`}
                        onClick={() => setQuery("")}
                      >
                        <span className="result-number">{topic.id}</span>
                        <span>
                          <strong>{pick(topic.title, topic.malayalam)}</strong>
                          <small lang={lang === "ml" ? "en" : "ml"}>
                            {pick(topic.malayalam, topic.title)}
                          </small>
                        </span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))
                  ) : (
                    <p className="empty-search">
                      {pick(
                        'No topics found. Try "pricing", "brand", or "വിപണി".',
                        'ടോപ്പിക്കുകൾ കണ്ടെത്തിയില്ല. "pricing", "brand", "വിപണി" എന്നിവ തിരയൂ.'
                      )}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="language-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "ml" ? "is-active" : ""}
                onClick={() => setLang("ml")}
                aria-pressed={lang === "ml"}
              >
                <span>അ</span> മലയാളം
              </button>
            </div>

            <div className="topbar-avatar" aria-label={pick("Your learning space", "നിങ്ങളുടെ പഠനയിടം")}>
              S<span />
            </div>
          </div>
        </header>

        <main id="main-content" className="main-content">
          {children}
        </main>

        <footer className="site-footer">
          <span>
            {pick(
              "Made for understanding. Not just memorising.",
              "മനസ്സിലാക്കി പഠിക്കാൻ. കാണാതെ പഠിക്കാനല്ല."
            )}
          </span>
          <a
            className="creator-credit"
            href={ADMIN_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon /> @{ADMIN_INSTAGRAM}
          </a>
          <span>
            {pick(
              "Independent study notes · English & Malayalam",
              "സ്വതന്ത്ര പഠന കുറിപ്പുകൾ · ഇംഗ്ലീഷും മലയാളവും"
            )}
          </span>
        </footer>
      </div>
    </div>
  );
}
