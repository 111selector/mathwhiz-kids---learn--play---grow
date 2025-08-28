import { SkillLevel, Topic } from './types';
import { TranslationKey } from './i18n';

export const SKILL_LEVEL_CONFIG: {
  [key in SkillLevel]: {
    name: TranslationKey;
    promptSystemInstruction: string;
    color: string;
  };
} = {
  [SkillLevel.TODDLER]: {
    name: 'skillToddler',
    promptSystemInstruction: 'You are an expert in early childhood education. Create fun, simple, visual-based math questions for toddlers aged 1-3. Questions should use objects kids love like animals, toys, or fruit. Explanations must be one encouraging sentence. Crucially, the correct answer must be one of the provided options.',
    color: 'bg-green-400',
  },
  [SkillLevel.PRESCHOOL]: {
    name: 'skillPreschool',
    promptSystemInstruction: 'You are a fun preschool teacher. Create math games and puzzles for children aged 4-6. Use small stories. Numbers should be below 20. Explanations should be simple and positive. Crucially, the correct answer must be one of the provided options.',
    color: 'bg-blue-400',
  },
  [SkillLevel.ELEMENTARY]: {
    name: 'skillElementary',
    promptSystemInstruction: 'You are a creative storyteller and math teacher for kids aged 7-10. Create word problems involving basic arithmetic. Stories should be relatable. Explanations should break down the steps clearly. Crucially, the correct answer must be one of the provided options.',
    color: 'bg-yellow-400',
  },
  [SkillLevel.MIDDLE_SCHOOL]: {
    name: 'skillMiddleSchool',
    promptSystemInstruction: 'You are a smart and cool math tutor for middle schoolers aged 11-14. Create beginner-level algebra, number sequence puzzles, or fraction questions. Explanations must be clear and logical. Crucially, the correct answer must be one of the provided options.',
    color: 'bg-red-400',
  },
};

export const TOPICS_CONFIG: {
  [key in Topic]: {
    name: TranslationKey;
    prompt: string;
  };
} = {
  [Topic.COUNTING]: { name: 'topicCounting', prompt: 'Create a question about counting 1 to 10 items.' },
  [Topic.PATTERNS]: { name: 'topicPatterns', prompt: 'Create a question asking to identify the next item in a simple visual or number pattern.' },
  [Topic.ADDITION]: { name: 'topicAddition', prompt: 'Create a simple addition word problem.' },
  [Topic.SUBTRACTION]: { name: 'topicSubtraction', prompt: 'Create a simple subtraction word problem.' },
  [Topic.MULTIPLICATION]: { name: 'topicMultiplication', prompt: 'Create a basic multiplication problem.' },
  [Topic.DIVISION]: { name: 'topicDivision', prompt: 'Create a basic division problem with no remainder.' },
  [Topic.ALGEBRA]: { name: 'topicAlgebra', prompt: 'Create a beginner algebra problem like "2x = 10, what is x?".' },
};

export const XP_PER_CORRECT_ANSWER = 10;
export const CORRECT_ANSWERS_TO_LEVEL_UP = 5;
