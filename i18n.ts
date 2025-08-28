import React, { createContext, useContext, useState, ReactNode } from 'react';

export const LANGUAGES = {
  en: "English",
  es: "Español",
};

type Language = keyof typeof LANGUAGES;

const translations = {
  en: {
    appName: "MathWhiz Kids",
    welcome: "Welcome",
    learnToday: "What would you like to learn today?",
    handoutsTitle: "Math Handouts",
    handoutsDescription: "Explore lessons and concepts. From nursery rhymes about numbers to high school algebra.",
    backToDashboard: "Back to Dashboard",
    generatingQuestion: "Generating a fun question...",
    checkAnswer: "Check Answer",
    showHint: "Show Hint",
    hideHint: "Hide Hint",
    hint: "Hint:",
    greatJob: "Great Job!",
    almost: "Almost!",
    correctAnswerWas: "The correct answer was",
    nextQuestion: "Next Question",
    topicProgress: "Topic Progress",
    signInWelcome: "Welcome Back!",
    signInContinue: "Let's continue your learning journey!",
    signUpCreate: "Create Account",
    signUpJoin: "Join the adventure as a...",
    student: "Student",
    parent: "Parent",
    teacher: "Teacher",
    signUpAs: "Sign Up as a {role}",
    forgotPassword: "Forgot Password?",
    or: "OR",
    signInGoogle: "Sign In with Google",
    signInMicrosoft: "Sign In with Microsoft",
    haveAccount: "Already have an account? Sign In",
    noAccount: "Don't have an account? Sign Up",
    dashboard: "Dashboard",
    handouts: "Handouts",
    logout: "Logout",
    email: "Email",
    password: "Password",
    signIn: "Sign In",
    switchToDarkMode: "Switch to Dark Mode",
    switchToLightMode: "Switch to Light Mode",
    changeLanguage: "Change Language",
    nurseryTitle: "Nursery: Learning to Count",
    nurseryDesc: "Fun ways to count with songs and objects.",
    elementaryTitle: "Elementary: Intro to Multiplication",
    elementaryDesc: "Understanding groups and repeated addition.",
    middleSchoolTitle: "Middle School: What is Algebra?",
    middleSchoolDesc: "Solving for 'x' and understanding variables.",
    highSchoolTitle: "High School: The Pythagorean Theorem",
    highSchoolDesc: "Exploring the relationship between the sides of a right triangle.",
    currentStreak: "Current Streak",
    longestStreak: "Longest Streak",
    changeSkillLevel: "Change Your Skill Level",
    chooseTopic: "Choose a Topic to Practice",
    skillToddler: "Little Learner",
    skillPreschool: "Preschool Pro",
    skillElementary: "Grade School Genius",
    skillMiddleSchool: "Middle School Master",
    topicCounting: "Counting",
    topicPatterns: "Patterns",
    topicAddition: "Addition",
    topicSubtraction: "Subtraction",
    topicMultiplication: "Multiplication",
    topicDivision: "Division",
    topicAlgebra: "Algebra",
    onboardingWelcomeTitle: "Welcome, {name}!",
    onboardingWelcomeText: "We're so excited to have you join MathWhiz Kids. Let's get you set up for a fun learning adventure!",
    onboardingSkillTitle: "What's your skill level?",
    onboardingSkillText: "Choose a starting point. You can always change this later from your dashboard.",
    onboardingTourTitle: "How it Works",
    onboardingTourText: "Complete quizzes to earn XP and build up your learning streak. Level up to unlock new challenges!",
    onboardingTopicTitle: "Choose your first topic",
    onboardingTopicText: "Pick something you'd like to practice. You can always try other topics later!",
    onboardingNext: "Next",
    onboardingStart: "Let's Get Started!",
    back: "Back",
    signInWithProvider: "Sign in with {provider}",
  },
  es: {
    appName: "MathWhiz Kids",
    welcome: "¡Bienvenido(a)",
    learnToday: "¿Qué te gustaría aprender hoy?",
    handoutsTitle: "Folletos de Matemáticas",
    handoutsDescription: "Explora lecciones y conceptos. Desde rimas infantiles sobre números hasta álgebra de secundaria.",
    backToDashboard: "Volver al Panel",
    generatingQuestion: "Generando una pregunta divertida...",
    checkAnswer: "Verificar Respuesta",
    showHint: "Mostrar Pista",
    hideHint: "Ocultar Pista",
    hint: "Pista:",
    greatJob: "¡Gran Trabajo!",
    almost: "¡Casi!",
    correctAnswerWas: "La respuesta correcta era",
    nextQuestion: "Siguiente Pregunta",
    topicProgress: "Progreso del Tema",
    signInWelcome: "¡Bienvenido(a) de Vuelta!",
    signInContinue: "¡Continuemos tu viaje de aprendizaje!",
    signUpCreate: "Crear Cuenta",
    signUpJoin: "Únete a la aventura como...",
    student: "Estudiante",
    parent: "Padre/Madre",
    teacher: "Profesor(a)",
    signUpAs: "Registrarse como {role}",
    forgotPassword: "¿Olvidaste la contraseña?",
    or: "O",
    signInGoogle: "Iniciar sesión con Google",
    signInMicrosoft: "Iniciar sesión con Microsoft",
    haveAccount: "¿Ya tienes una cuenta? Inicia Sesión",
    noAccount: "¿No tienes una cuenta? Regístrate",
    dashboard: "Panel",
    handouts: "Folletos",
    logout: "Cerrar Sesión",
    email: "Correo electrónico",
    password: "Contraseña",
    signIn: "Iniciar Sesión",
    switchToDarkMode: "Cambiar a Modo Oscuro",
    switchToLightMode: "Cambiar a Modo Claro",
    changeLanguage: "Cambiar Idioma",
    nurseryTitle: "Guardería: Aprendiendo a Contar",
    nurseryDesc: "Formas divertidas de contar con canciones y objetos.",
    elementaryTitle: "Primaria: Introducción a la Multiplicación",
    elementaryDesc: "Entendiendo grupos y sumas repetidas.",
    middleSchoolTitle: "Secundaria: ¿Qué es el Álgebra?",
    middleSchoolDesc: "Resolviendo para 'x' y entendiendo variables.",
    highSchoolTitle: "Bachillerato: El Teorema de Pitágoras",
    highSchoolDesc: "Explorando la relación entre los lados de un triángulo rectángulo.",
    currentStreak: "Racha Actual",
    longestStreak: "Mejor Racha",
    changeSkillLevel: "Cambia Tu Nivel de Habilidad",
    chooseTopic: "Elige un Tema para Practicar",
    skillToddler: "Pequeño Aprendiz",
    skillPreschool: "Profesional de Preescolar",
    skillElementary: "Genio de Primaria",
    skillMiddleSchool: "Maestro de Secundaria",
    topicCounting: "Contar",
    topicPatterns: "Patrones",
    topicAddition: "Suma",
    topicSubtraction: "Resta",
    topicMultiplication: "Multiplicación",
    topicDivision: "División",
    topicAlgebra: "Álgebra",
    onboardingWelcomeTitle: "¡Bienvenido(a), {name}!",
    onboardingWelcomeText: "Estamos muy emocionados de que te unas a MathWhiz Kids. ¡Vamos a prepararte para una divertida aventura de aprendizaje!",
    onboardingSkillTitle: "¿Cuál es tu nivel de habilidad?",
    onboardingSkillText: "Elige un punto de partida. Siempre puedes cambiar esto más tarde desde tu panel.",
    onboardingTourTitle: "Cómo Funciona",
    onboardingTourText: "Completa cuestionarios para ganar XP y aumentar tu racha de aprendizaje. ¡Sube de nivel para desbloquear nuevos desafíos!",
    onboardingTopicTitle: "Elige tu primer tema",
    onboardingTopicText: "Selecciona algo que te gustaría practicar. ¡Siempre puedes probar otros temas más tarde!",
    onboardingNext: "Siguiente",
    onboardingStart: "¡Empecemos!",
    back: "Volver",
    signInWithProvider: "Iniciar sesión con {provider}",
  },
};

export type TranslationKey = keyof typeof translations['en'];

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey, params?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKey, params?: Record<string, string>): string => {
    let text = (translations[language] && translations[language][key]) || translations['en'][key] || key;
    if (params) {
      Object.keys(params).forEach(paramKey => {
        text = text.replace(`{${paramKey}}`, params[paramKey]);
      });
    }
    return text;
  };

  return React.createElement(
    I18nContext.Provider,
    { value: { language, setLanguage, t } },
    children
  );
};

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
};