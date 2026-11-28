import { modules } from "../data/courseContent";
import { ModuleCard } from "./OverviewPage";
import { useLanguage } from "../context/LanguageContext";

export function ModulesListPage() {
  const { pick } = useLanguage();

  return (
    <div className="page-enter">
      <div className="page-heading">
        <p className="eyebrow">{pick("THE COMPLETE LEARNING PATH", "സമ്പൂർണ്ണ പഠനപാത")}</p>
        <h1>{pick("Your syllabus, simplified.", "സിലബസ്, ഇനി വളരെ ലളിതം.")}</h1>
        <p>
          {pick(
            "Choose any module below to read bilingual English & Malayalam notes with real-life examples.",
            "ഒരു module തിരഞ്ഞെടുക്കൂ. ആശയങ്ങൾ മലയാളത്തിലും ഇംഗ്ലീഷിലും മനസ്സിലാക്കി പഠിക്കാം."
          )}
        </p>
      </div>
      <div className="all-module-grid">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </div>
      <p className="content-disclaimer">
        {pick(
          "26 units across Modules 1–4, including 4 practical units. Module 5 is teacher-specific and has no prescribed topics in the supplied syllabus.",
          "മൊഡ്യൂൾ 1–4 വരെയായി 26 യൂണിറ്റുകൾ (4 പ്രാക്ടിക്കൽ യൂണിറ്റുകൾ ഉൾപ്പെടെ). മൊഡ്യൂൾ 5 അധ്യാപകൻ നിർദ്ദേശിക്കുന്ന ഭാഗമാണ്."
        )}
      </p>
    </div>
  );
}
