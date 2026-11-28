export type Language = "en" | "ml";

export type ModuleId = "mod-1" | "mod-2" | "mod-3" | "mod-4" | "mod-5";

export type ExamSeries = "A" | "B";

export type LearningDomain = "K" | "U" | "A" | "An";

export type QuestionType = "direct" | "assertion-reason" | "statement" | "match";

export type DifficultyLevel = "Foundational" | "Intermediate" | "Analytical";

export type QuestionOrigin = "past-paper" | "generated-practice";

export type QuestionReviewStatus = "verified" | "review-ambiguous" | "review-misprint";

export interface ModuleInfo {
  id: ModuleId;
  number: number;
  title: string;
  titleMl: string;
  subtitle: string;
  subtitleMl: string;
  sourcePages: string;
  diagramId: string;
  overview: string;
  overviewMl: string;
}

export interface TopicQuote {
  author: string;
  text: string;
}

export interface TopicPoint {
  label?: string;
  text: string;
}

export interface TopicSection {
  heading: string;
  headingMl?: string;
  body?: string;
  points?: TopicPoint[];
  examples?: string[];
  quote?: TopicQuote;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Topic {
  id: string;
  moduleId: ModuleId;
  slug: string;
  number: string;
  title: string;
  titleMl: string;
  summary: string;
  summaryMl: string;
  sourcePages: string;
  definitions: TopicQuote[];
  sections: TopicSection[];
  comparisons?: ComparisonTable[];
  keyTakeaways: string[];
  keyTakeawaysMl: string[];
  diagramId?: string;
  examScopeNote?: string;
}

export interface CanonicalOption {
  id: string;
  text: string;
}

export interface SeriesAppearance {
  series: ExamSeries;
  questionNumber: number;
  part: "A" | "B";
  marks: 1 | 2;
  /** Maps printed letter ('a'|'b'|'c'|'d') to canonical option id */
  optionMap: Record<"a" | "b" | "c" | "d", string>;
}

export interface QuestionRecord {
  id: string;
  origin: QuestionOrigin;
  sourceMeta: {
    qpCode?: string;
    examLabel?: string;
    courseCode?: string;
    notePages?: string;
    crossCheck: "notes-supported" | "subject-knowledge" | "mixed";
  };
  part: "A" | "B";
  marks: 1 | 2;
  learningDomain: LearningDomain;
  courseOutcomes: number[];
  questionType: QuestionType;
  difficulty: DifficultyLevel;
  moduleId: ModuleId;
  relatedTopicId?: string;
  stem: string;
  options: CanonicalOption[];
  correctOptionId: string;
  explanation: string;
  explanationMl: string;
  reviewStatus: QuestionReviewStatus;
  reviewNote?: string;
  seriesAppearances?: SeriesAppearance[];
}

export interface Flashcard {
  id: string;
  moduleId: ModuleId;
  topicId: string;
  category: "Definition" | "Concept" | "Distinction" | "Framework";
  front: string;
  frontMl: string;
  back: string;
  backMl: string;
  example?: string;
  sourceRef: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  termMl: string;
  definition: string;
  definitionMl: string;
  moduleId: ModuleId;
  topicId: string;
  sourceRef: string;
}
