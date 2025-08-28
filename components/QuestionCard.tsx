import React from 'react';
import { Question } from '../types';
import { MathPlaceholderIcon } from './Icons';

interface QuestionCardProps {
  question: Question;
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  disabled: boolean;
  imageLoading: boolean;
  questionLoading?: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswerSelect, selectedAnswer, disabled, imageLoading, questionLoading }) => {
  const getButtonClass = (option: string) => {
    const baseClass = "w-full text-left p-4 rounded-xl border-2 text-xl font-bold transition-all duration-200 ease-in-out transform hover:scale-105 disabled:opacity-70 disabled:transform-none";
    if (option === selectedAnswer) {
      return `${baseClass} bg-purple-500 border-purple-700 text-white shadow-lg`;
    }
    return `${baseClass} bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200`;
  };

  return (
    <div className="relative w-full max-w-2xl p-6 md:p-8 bg-white/90 dark:bg-slate-800/90 rounded-3xl shadow-2xl backdrop-blur-md">
      {questionLoading && (
        <div className="absolute inset-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-3xl">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-500"></div>
        </div>
      )}
      <div className="aspect-square w-full bg-slate-200 dark:bg-slate-700 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
        {imageLoading ? (
           <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-500"></div>
        ) : question.imageUrl ? (
            <img src={question.imageUrl} alt={question.imagePrompt || 'Visual representation of the question'} className="w-full h-full object-cover"/>
        ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-slate-400 dark:text-slate-500">
              <MathPlaceholderIcon className="w-full h-full opacity-70" />
            </div>
        )}
      </div>
      <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white mb-6 text-center">
        {question.questionText}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswerSelect(option)}
            disabled={disabled}
            className={getButtonClass(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;