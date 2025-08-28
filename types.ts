export enum SkillLevel {
  TODDLER = 'TODDLER', // Ages 1-3
  PRESCHOOL = 'PRESCHOOL', // Ages 4-6
  ELEMENTARY = 'ELEMENTARY', // Ages 7-10
  MIDDLE_SCHOOL = 'MIDDLE_SCHOOL', // Ages 11-14
}

export enum Topic {
  COUNTING = 'COUNTING',
  ADDITION = 'ADDITION',
  SUBTRACTION = 'SUBTRACTION',
  MULTIPLICATION = 'MULTIPLICATION',
  DIVISION = 'DIVISION',
  PATTERNS = 'PATTERNS',
  ALGEBRA = 'ALGEBRA',
}

export interface Question {
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  imagePrompt?: string;
  imageUrl?: string;
}

export enum Role {
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  TEACHER = 'TEACHER',
}

export interface User {
  name: string;
  role: Role;
  isNewUser?: boolean;
  // In a real app, this would be more detailed
  progress: {
    skillLevel: SkillLevel;
    xp: number;
    longestStreak: number;
  };
}