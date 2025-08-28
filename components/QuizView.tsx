import React, { useState, useEffect, useCallback } from 'react';
import { Question, SkillLevel, Topic } from '../types';
import { generateQuestion, generateImage } from '../services/geminiService';
import QuestionCard from './QuestionCard';
import FeedbackModal from './FeedbackModal';
import { LightbulbIcon, BackIcon } from './Icons';
import { useTranslation } from '../i18n';
import { LANGUAGES } from '../i18n';

interface QuizViewProps {
  skillLevel: SkillLevel;
  topic: Topic;
  onCorrectAnswer: () => void;
  onIncorrectAnswer: () => void;
  onBackToDashboard: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ skillLevel, topic, onCorrectAnswer, onIncorrectAnswer, onBackToDashboard }) => {
  const { t, language } = useTranslation();
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [questionLoading, setQuestionLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState<string[]>([]);

  const fetchNewQuestion = useCallback(async () => {
    setQuestionLoading(true);
    setImageLoading(true);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setShowHint(false);

    const q = await generateQuestion(skillLevel, topic, language as keyof typeof LANGUAGES, previousQuestions);
    
    // Add the new question's text to our list to avoid repeats.
    if(q) {
        setPreviousQuestions(prev => [...prev, q.questionText]);
    }
    
    setCurrentQuestion(q);
    setQuestionLoading(false);

    if (q.imagePrompt) {
        const imageUrl = await generateImage(q.imagePrompt);
        setCurrentQuestion(prevQ => prevQ ? { ...prevQ, imageUrl: imageUrl ?? undefined } : null);
    }
    setImageLoading(false);

  }, [skillLevel, topic, language, previousQuestions]);

  useEffect(() => {
    fetchNewQuestion();
  }, [fetchNewQuestion]);

  const handleAnswerSubmit = () => {
    if (!selectedAnswer || !currentQuestion) return;
    const correct = selectedAnswer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      onCorrectAnswer();
    } else {
      onIncorrectAnswer();
    }
  };

  const handleNextQuestion = () => {
    fetchNewQuestion();
  };

  if (questionLoading && !currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white/80 dark:bg-slate-800/80 rounded-3xl shadow-xl w-full h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500"></div>
        <p className="mt-4 text-slate-600 dark:text-slate-300 text-xl font-bold">{t('generatingQuestion')}</p>
      </div>
    );
  }
  
  if (!currentQuestion) {
      return null; // Should not happen after initial load
  }

  return (
    <div className="w-full flex flex-col items-center animate-fade-in-up">
       <button onClick={onBackToDashboard} className="flex items-center space-x-2 self-start mb-4 text-sm text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/50 font-bold px-4 py-2 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800/80 transition-colors">
            <BackIcon className="w-5 h-5" />
            <span>{t('backToDashboard')}</span>
        </button>
      <QuestionCard
        question={currentQuestion}
        onAnswerSelect={setSelectedAnswer}
        selectedAnswer={selectedAnswer}
        disabled={showFeedback}
        imageLoading={imageLoading}
        questionLoading={questionLoading}
      />
      <div className="mt-6 flex items-center space-x-4">
        <button
            onClick={() => setShowHint(!showHint)}
            disabled={questionLoading}
            className="flex items-center space-x-2 text-sm text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/50 font-bold px-4 py-2 rounded-full hover:bg-yellow-200 dark:hover:bg-yellow-800/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <LightbulbIcon className="w-5 h-5" />
            <span>{showHint ? t('hideHint') : t('showHint')}</span>
        </button>
        <button
            onClick={handleAnswerSubmit}
            disabled={!selectedAnswer || showFeedback || questionLoading}
            className="text-xl font-bold text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-full px-12 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
            {t('checkAnswer')}
        </button>
      </div>
       {showHint && !questionLoading && (
        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/40 border border-yellow-300 dark:border-yellow-700 rounded-xl text-yellow-800 dark:text-yellow-200 animate-fade-in-up">
            <p><strong>{t('hint')}</strong> {currentQuestion.explanation}</p>
        </div>
      )}

      {showFeedback && (
        <FeedbackModal
          isCorrect={isCorrect!}
          explanation={currentQuestion.explanation}
          correctAnswer={currentQuestion.correctAnswer}
          onNext={handleNextQuestion}
        />
      )}
    </div>
  );
};

export default QuizView;
