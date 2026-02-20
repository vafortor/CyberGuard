
export interface Module {
  id: string;
  title: string;
  weeks: string;
  overview: string;
  learningObjectives: string[];
  content: ContentSection[];
  activity: string;
  quiz: QuizQuestion[];
}

export interface ContentSection {
  title: string;
  body: string;
  icon?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface StudentInfo {
  fullName: string;
  email: string;
  dob: string;
  accessId: string;
  specialization: 'Defensive' | 'Offensive' | 'Compliance' | 'Generalist';
  registrationDate: string;
}

export interface UserProgress {
  student: StudentInfo | null;
  completedModules: string[];
  currentModuleId: string;
  quizScores: Record<string, number>;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface PracticeQuestion {
  question: string;
  answer: string;
}
