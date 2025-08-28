import React from 'react';
import { CheckIcon, XIcon } from './Icons';
import { useTranslation } from '../i18n';

interface FeedbackModalProps {
  isCorrect: boolean;
  explanation: string;
  correctAnswer: string;
  onNext: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isCorrect, explanation, correctAnswer, onNext }) => {
  const { t } = useTranslation();
  const bgColor = isCorrect ? 'bg-green-100 dark:bg-green-900/50 border-green-400 dark:border-green-700' : 'bg-red-100 dark:bg-red-900/50 border-red-400 dark:border-red-700';
  const textColor = isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200';
  const buttonColor = isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600';
  const Icon = isCorrect ? CheckIcon : XIcon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className={`relative w-full max-w-md p-8 rounded-3xl border-4 shadow-2xl text-center ${bgColor} ${textColor}`}>
        <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center -mt-20 mb-4 ring-4 ring-white dark:ring-slate-800 ${isCorrect ? 'bg-green-500' : 'bg-red-500'} text-white`}>
          <Icon className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black mb-2">{isCorrect ? t('greatJob') : t('almost')}</h2>
        <p className="text-lg mb-6">
          {!isCorrect && (
            <span className="font-bold">{t('correctAnswerWas')} {correctAnswer}. </span>
          )}
          {explanation}
        </p>
        <button
          onClick={onNext}
          className={`w-full text-xl font-bold text-white rounded-full px-8 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ${buttonColor}`}
        >
          {t('nextQuestion')}
        </button>
      </div>
    </div>
  );
};

export default FeedbackModal;