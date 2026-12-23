/**
 * Shared contract for Verdict.
 * Frontend, AST analyzer, AI engine, and database rows should all use these types.
 */

export type SessionMode = "assessment" | "practice";

export type QuestionArchetype = "mutation" | "edge_case" | "architecture";

export type VerdictTier =
  | "VERIFIED_AUTHOR"
  | "PARTIAL_OWNERSHIP"
  | "HIGH_BLUFF_RISK";

export type SourceLanguage = "javascript" | "typescript" | "python";

export type AnswerInputMethod = "voice" | "text" | "mixed";

export interface ComplexityBreakdown {
  branches: number;
  loops: number;
  asyncOps: number;
  errorHandling: number;
}

export interface ExtractedFunction {
  id: string;
  filePath: string;
  language: SourceLanguage;
  functionName: string;
  code: string;
  startLine: number;
  endLine: number;
  complexityScore: number;
  complexityBreakdown: ComplexityBreakdown;
}

export interface RoundGrade {
  accuracyScore: number;
  specificityScore: number;
  fluencyScore: number;
  totalRoundScore: number;
  referencedActualSymbols: boolean;
  bluffDetected: boolean;
  feedback: string;
  learningTip: string;
}

export interface VivaRound {
  roundNumber: 1 | 2 | 3;
  archetype: QuestionArchetype;
  filePath: string;
  language: string;
  functionName: string;
  originalCode: string;
  mutatedCode: string;
  changedLineNumber: number;
  question: string;
  expectedKeyConcepts: string[];
  mutationExplanation: string;
  userAnswer?: string;
  inputMethod?: AnswerInputMethod;
  timeTakenSeconds?: number;
  tabSwitches?: number;
  pasteAttempts?: number;
  grade?: RoundGrade;
}

export interface VerdictSession {
  id: string;
  repoUrl: string;
  repoOwner: string;
  repoName: string;
  candidateName: string;
  mode: SessionMode;
  status: "in_progress" | "completed";
  rounds: VivaRound[];
  overallScore?: number;
  verdictTier?: VerdictTier;
  executiveSummary?: string;
  totalTabSwitches: number;
  totalPasteAttempts: number;
  createdAt: string;
  completedAt?: string;
}
