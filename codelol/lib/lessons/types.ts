// agent-notes: { ctx: "TypeScript types for general multi-language lessons and quizzes", deps: [], state: active, last: "sato@2026-10-11" }
export type Tier = "Beginner" | "Intermediate" | "Expert" | "Interview";

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
};

export type LessonExample = {
  explanation: string;
  code: string;
};

export type VerificationCheck = {
  type: "requires_syntax" | "requires_output" | "requires_call_count";
  pattern?: string;
  expectedMessage: string;
};

export interface BiteSizedHumor {
  meaning: string;
  meaningGeneral?: string;
  funnyEgTamil: string;
  funnyEgGeneral?: string;
}

export interface WorkoutStep {
  stepNumber?: number;
  title: string;
  code: string;
  lineExplanation: string;
  memeNote?: string;
  explanation?: string;
  proudGeneral?: string;
  proudTamil?: string;
  practicePrompt?: string;
}

export type Lesson = {
  id: number;
  language?: string;
  chapter: string;
  tier: Tier;
  title: string;
  sticker: string;
  biteSized: BiteSizedHumor;
  codeExample: string;
  starterCode?: string;
  solutionCode?: string;
  hints?: [string, string, string] | string[];
  expectedErrorRoast?: string;
  workoutSteps?: WorkoutStep[];
  expectedOutput?: string | RegExp;
  gifKeyword: string;
  miniQuizQuestion: QuizQuestion;
  topicRequirement?: {
    pattern: string;
    errorMessage: string;
  };
  verificationChecks?: VerificationCheck[];
  examples?: LessonExample[];
};
