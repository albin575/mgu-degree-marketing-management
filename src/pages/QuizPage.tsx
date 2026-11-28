import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  RotateCcw,
  Trophy,
  X
} from "lucide-react";
import { modules, quizQuestions } from "../data/courseContent";
import { useLanguage } from "../context/LanguageContext";

export function QuizPage() {
  const { pick } = useLanguage();
  const [started, setStarted] = useState(false);
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = quizQuestions.filter(
    (question) => filter === "all" || question.topic.startsWith(`${filter}.`)
  );
  const question = questions[index];
  const score = answers.filter((answer, i) => answer === questions[i]?.answer).length;

  function reset() {
    setStarted(false);
    setFinished(false);
    setIndex(0);
    setSelected(null);
    setAnswers([]);
  }

  function next() {
    if (selected === null) return;
    setAnswers([...answers, selected]);
    if (index + 1 === questions.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  return (
    <div className="practice-page page-enter">
      <div className="page-heading">
        <p className="eyebrow">{pick("NO PRESSURE. JUST PRACTICE.", "സമ്മർദ്ദമില്ല. പരിശീലനം മാത്രം.")}</p>
        <h1>{pick("Give your brain a little check.", "പഠിച്ചതൊന്ന് പരീക്ഷിച്ചു നോക്കാം.")}</h1>
        <p>
          {pick(
            "Test your understanding one question at a time, with instant explanations in English and Malayalam.",
            "മനസ്സിലായോ എന്ന് നോക്കാം. ഓരോ ഉത്തരത്തിനും വ്യക്തമായ വിശദീകരണമുണ്ട്."
          )}
        </p>
      </div>

      {!started ? (
        <section className="quiz-intro">
          <div className="quiz-start-icon">
            <Trophy size={34} />
          </div>
          <span className="eyebrow">
            {pick("YOUR MARKETING KNOWLEDGE CHECK", "മാർക്കറ്റിംഗ് അറിവ് പരിശോധന")}
          </span>
          <h2>{pick("You know more than you think.", "നിങ്ങൾക്കറിയാവുന്നത് വിചാരിക്കുന്നതിലും കൂടുതലാണ്.")}</h2>
          <p>
            {pick(
              <>
                One question at a time. Instant explanations.
                <br />
                No timer, no leaderboard, no stress.
              </>,
              <>
                ഒരു സമയം ഒരു ചോദ്യം. ഉടനടി വിശദീകരണം.
                <br />
                ടൈമറില്ല, സമ്മർദ്ദമില്ല.
              </>
            )}
          </p>
          <label htmlFor="quiz-module">{pick("Choose your practice set", "പരിശീലന സെറ്റ് തിരഞ്ഞെടുക്കൂ")}</label>
          <select
            id="quiz-module"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">
              {pick("All modules · 12 questions", "എല്ലാ മൊഡ്യൂളുകളും · 12 ചോദ്യങ്ങൾ")}
            </option>
            {modules.slice(0, 4).map((module) => (
              <option key={module.id} value={module.id}>
                {pick(
                  `Module ${module.id} · 3 questions`,
                  `മൊഡ്യൂൾ ${module.id} · 3 ചോദ്യങ്ങൾ`
                )}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="ui-btn ui-btn-default ui-btn-lg"
            onClick={() => setStarted(true)}
          >
            {pick(
              `Let's do this · ${questions.length} questions`,
              `തുടങ്ങാം · ${questions.length} ചോദ്യങ്ങൾ`
            )}{" "}
            <ArrowRight size={16} />
          </button>
          <small>
            {pick(
              <>
                Practice questions, not official university exam questions.
                <br />
                Your quiz answers are only kept for this open session.
              </>,
              <>
                പരിശീലന ചോദ്യങ്ങൾ മാത്രമാണ്, ഔദ്യോഗിക സർവകലാശാലാ ചോദ്യങ്ങളല്ല.
                <br />
                ഉത്തരങ്ങൾ ഈ സെഷനിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്.
              </>
            )}
          </small>
        </section>
      ) : finished ? (
        <section className="quiz-results" aria-live="polite">
          <div className="quiz-start-icon">
            <Trophy size={36} />
          </div>
          <p className="eyebrow">{pick("THAT'S A WRAP", "പൂർത്തിയായി")}</p>
          <h2>
            {score === questions.length
              ? pick("Look at you, marketing mind.", "കൊള്ളാം, മികച്ച പ്രകടനം!")
              : pick("Every attempt is progress.", "ഓരോ ശ്രമവും മുന്നേറ്റമാണ്.")}
          </h2>
          <div className="quiz-score">
            {score}
            <span> / {questions.length}</span>
          </div>
          <p className="result-msg">
            {score === questions.length
              ? pick(
                  "Every answer is right! Try explaining each concept using your own real-life examples now.",
                  "എല്ലാ ഉത്തരങ്ങളും ശരിയാണ്. ഇനി concepts സ്വന്തം ഉദാഹരണങ്ങൾ ഉപയോഗിച്ച് വിശദീകരിക്കാൻ ശ്രമിക്കൂ."
                )
              : pick(
                  "Mistakes are part of learning. Revisit the linked topics below to lock in the concepts.",
                  "തെറ്റുകൾ പഠനത്തിന്റെ ഭാഗമാണ്. താഴെയുള്ള topics വീണ്ടും വായിച്ച് ഉറപ്പിക്കാം."
                )}
          </p>
          <div className="result-review">
            {questions.map((item, i) => (
              <Link to={`/modules/${item.topic.split(".")[0]}?topic=${item.topic}`} key={item.topic}>
                {answers[i] === item.answer ? <Check size={18} /> : <X size={18} />}
                <span>{pick(item.questionEn, item.question)}</span>
                <ArrowUpRight size={15} />
              </Link>
            ))}
          </div>
          <button type="button" className="ui-btn ui-btn-default ui-btn-lg" onClick={reset}>
            <RotateCcw size={16} /> {pick("Practice again", "വീണ്ടും പരിശീലിക്കുക")}
          </button>
        </section>
      ) : (
        <section className="quiz-question">
          <div className="quiz-question-top">
            <span className="eyebrow">
              {pick(
                `QUESTION ${String(index + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`,
                `ചോദ്യം ${String(index + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`
              )}
            </span>
            <span>{pick(`UNIT ${question.topic}`, `യൂണിറ്റ് ${question.topic}`)}</span>
          </div>
          <progress
            value={index + 1}
            max={questions.length}
            aria-label={pick("Quiz progress", "ക്വിസ് പുരോഗതി")}
          />
          <h2>{pick(question.questionEn, question.question)}</h2>
          <div className="quiz-options">
            {pick(question.optionsEn, question.options).map((option, i) => (
              <button
                type="button"
                key={option}
                className={`quiz-option${
                  selected !== null && i === question.answer ? " correct" : ""
                }${selected === i && i !== question.answer ? " incorrect" : ""}`}
                onClick={() => setSelected(i)}
                disabled={selected !== null}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span>{option}</span>
                {selected !== null && i === question.answer && <Check size={19} />}
                {selected === i && i !== question.answer && <X size={19} />}
              </button>
            ))}
          </div>

          {selected !== null && (
            <div
              className={`answer-explanation ${selected === question.answer ? "right" : "wrong"}`}
              role="status"
            >
              <strong>
                {selected === question.answer
                  ? pick("You got it!", "ശരിയാണ്!")
                  : pick("A little learning moment.", "ഇതാ ശരിയായ വിശദീകരണം.")}
              </strong>
              <p>{pick(question.explanationEn, question.explanation)}</p>
              <Link to={`/modules/${question.topic.split(".")[0]}?topic=${question.topic}`}>
                {pick("Explore this concept", "ഈ ആശയം വായിക്കാം")} <ArrowUpRight size={13} />
              </Link>
            </div>
          )}

          <div className="quiz-actions">
            <button type="button" className="ui-btn ui-btn-ghost" onClick={reset}>
              <ArrowLeft size={16} /> {pick("Back to sets", "സെറ്റുകളിലേക്ക് മടങ്ങുക")}
            </button>
            <button
              type="button"
              className="ui-btn ui-btn-default ui-btn-lg"
              disabled={selected === null}
              onClick={next}
            >
              {index + 1 === questions.length
                ? pick("See my results", "ഫലം കാണുക")
                : pick("Next question", "അടുത്ത ചോദ്യം")}
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
      )}

      <p className="practice-footnote">
        <BookOpen size={15} />{" "}
        {pick(
          "Made for learning, not judging. You've got this.",
          "പഠിക്കാനായി തയ്യാറാക്കിയത്. നിങ്ങൾക്ക് തീർച്ചയായും സാധിക്കും."
        )}
      </p>
    </div>
  );
}
