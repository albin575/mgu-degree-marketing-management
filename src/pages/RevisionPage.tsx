import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, Sparkles, Zap } from "lucide-react";
import { allTopics, modules } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

export function RevisionPage() {
  const { pick } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const topics = allTopics.filter(
    (topic) => !topic.practical && (filter === "all" || topic.id.startsWith(`${filter}.`))
  );
  const safeIndex = index < topics.length ? index : 0;
  const topic = topics[safeIndex];

  function move(direction: number) {
    setFlipped(false);
    setIndex((current) => (current + direction + topics.length) % topics.length);
  }

  return (
    <div className="practice-page page-enter">
      <div className="page-heading">
        <p className="eyebrow">
          {pick("SMALL CARDS. BIG AHA MOMENTS.", "ചെറിയ കാർഡുകൾ. വലിയ ഓർമ്മകൾ.")}
        </p>
        <h1>{pick("Make the concepts stick.", "ആശയങ്ങൾ മനസ്സിൽ ഉറപ്പിക്കാം.")}</h1>
        <p>
          {pick(
            "Recall the meaning in your own words first, then click the card to reveal the full explanation.",
            "ആദ്യം ഓർത്തെടുക്കൂ. പിന്നെ card flip ചെയ്ത് ഉത്തരം നോക്കൂ."
          )}
        </p>
      </div>

      <div className="practice-toolbar">
        <label htmlFor="revision-module">{pick("Your revision deck", "റിവിഷൻ സെറ്റ്")}</label>
        <select
          id="revision-module"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <option value="all">
            {pick("All modules · 22 concepts", "എല്ലാ മൊഡ്യൂളുകളും · 22 ആശയങ്ങൾ")}
          </option>
          {modules.slice(0, 4).map((module) => (
            <option key={module.id} value={module.id}>
              {pick(
                `Module ${module.id} · ${module.topics.filter((item) => !item.practical).length} concepts`,
                `മൊഡ്യൂൾ ${module.id} · ${module.topics.filter((item) => !item.practical).length} ആശയങ്ങൾ`
              )}
            </option>
          ))}
        </select>
        <span>
          {safeIndex + 1} / {topics.length}
        </span>
      </div>

      <button
        type="button"
        className={`flashcard${flipped ? " is-flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
        aria-label={
          flipped
            ? pick("Show concept question", "ചോദ്യം കാണിക്കുക")
            : pick("Flip card to reveal explanation", "വിശദീകരണം കാണാൻ കാർഡ് മറിക്കുക")
        }
        aria-pressed={flipped}
      >
        <span className="flashcard-content" key={`${topic.id}-${flipped}`}>
          <span className="flashcard-label">
            <Zap size={16} />{" "}
            {pick(`UNIT ${topic.id}`, `യൂണിറ്റ് ${topic.id}`)} ·{" "}
            {flipped
              ? pick("THE AHA MOMENT", "വിശദീകരണം")
              : pick("RECALL FIRST", "ആദ്യം ഓർത്തെടുക്കൂ")}
          </span>
          <span className="flashcard-title">
            {flipped
              ? pick(topic.malayalam, topic.title)
              : pick(topic.title, topic.malayalam)}
          </span>
          <span className={`flashcard-description${flipped ? " answer" : ""}`}>
            {flipped
              ? pick(topic.introEn, topic.intro)
              : pick(
                  `${topic.malayalam} — Can you explain this concept in your own words?`,
                  `${topic.title} — ഈ ആശയം സ്വന്തം വാക്കുകളിൽ വിശദീകരിക്കാമോ?`
                )}
          </span>
          <span className="flip-hint">
            <RotateCcw size={15} />{" "}
            {flipped
              ? pick("Click to see the question", "ചോദ്യത്തിലേക്ക് മടങ്ങാൻ ക്ലിക്ക് ചെയ്യുക")
              : pick("Click anywhere to reveal", "ഉത്തരം കാണാൻ എവിടെയും ക്ലിക്ക് ചെയ്യുക")}
          </span>
        </span>
      </button>

      <div className="flashcard-controls">
        <button
          type="button"
          className="ui-btn ui-btn-outline ui-btn-lg"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={16} /> {pick("Previous", "മുമ്പത്തേത്")}
        </button>
        <Link to={`/modules/${topic.id.split(".")[0]}?topic=${topic.id}`} className="text-link">
          {pick("Read full notes", "മുഴുവൻ നോട്ടുകൾ")} <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="ui-btn ui-btn-default ui-btn-lg"
          onClick={() => move(1)}
        >
          {pick("Next card", "അടുത്ത കാർഡ്")} <ArrowRight size={16} />
        </button>
      </div>

      <div className="revision-advice">
        <Sparkles size={20} />
        <div>
          <strong>
            {pick(
              "Try active recall, not just rereading.",
              "വെറുതെ വായിക്കാതെ സ്വയം ഓർത്തെടുക്കാൻ ശ്രമിക്കുക."
            )}
          </strong>
          <p>
            {pick(
              "Pause and explain the idea aloud before flipping the card. Revisit the full notes for any concept that feels fuzzy.",
              "ഉത്തരം നോക്കുന്നതിനു മുമ്പ് ആശയം ഓർത്തെടുക്കാൻ ശ്രമിക്കുക. ബുദ്ധിമുട്ടുള്ള topics full notes-ൽ വീണ്ടും വായിക്കുക."
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
