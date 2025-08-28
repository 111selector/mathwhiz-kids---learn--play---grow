import React, { useState } from 'react';
import { User, SkillLevel, Topic } from '../types';
import { SKILL_LEVEL_CONFIG, TOPICS_CONFIG } from '../constants';
import { useTranslation } from '../i18n';
import { StarIcon, FireIcon } from './Icons';

interface OnboardingModalProps {
  user: User;
  currentSkillLevel: SkillLevel;
  onSelectSkillLevel: (level: SkillLevel) => void;
  onSelectTopicAndStart: (topic: Topic) => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ user, currentSkillLevel, onSelectSkillLevel, onSelectTopicAndStart }) => {
  const [step, setStep] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const { t } = useTranslation();

  const handleNext = () => setStep(s => s + 1);

  const totalSteps = 4;

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-2">{t('onboardingWelcomeTitle', { name: user.name })}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">{t('onboardingWelcomeText')}</p>
          </div>
        );
      case 2:
        return (
          <div className="w-full text-center">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">{t('onboardingSkillTitle')}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">{t('onboardingSkillText')}</p>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(SKILL_LEVEL_CONFIG).map(([levelKey, levelConfig]) => (
                <button
                  key={levelKey}
                  onClick={() => onSelectSkillLevel(levelKey as SkillLevel)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 font-bold ${
                    currentSkillLevel === levelKey
                      ? `${levelConfig.color} text-white border-transparent shadow-md`
                      : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-purple-400 dark:hover:border-purple-500'
                  }`}
                >
                  {t(levelConfig.name)}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
           <div className="w-full text-center">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">{t('onboardingTopicTitle')}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">{t('onboardingTopicText')}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(TOPICS_CONFIG).map(([topicKey, topicConfig]) => (
                <button
                  key={topicKey}
                  onClick={() => setSelectedTopic(topicKey as Topic)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 font-bold ${
                    selectedTopic === topicKey
                      ? 'bg-purple-500 text-white border-transparent shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-purple-400 dark:hover:border-purple-500'
                  }`}
                >
                  {t(topicConfig.name)}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="text-center">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">{t('onboardingTourTitle')}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">{t('onboardingTourText')}</p>
            <div className="flex justify-center gap-6">
                <div className="flex flex-col items-center p-4 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <StarIcon className="w-10 h-10 text-yellow-500 mb-2"/>
                    <span className="font-bold">XP</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <FireIcon className="w-10 h-10 text-orange-500 mb-2"/>
                    <span className="font-bold">Streaks</span>
                </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="relative w-full max-w-lg p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl flex flex-col items-center">
        <div className="w-full mb-8 min-h-[220px] flex items-center justify-center">
          {renderStepContent()}
        </div>

        <div className="flex justify-center space-x-2 mb-8">
            {Array.from({ length: totalSteps }).map((_, index) => (
                <div key={index} className={`w-3 h-3 rounded-full transition-colors ${step === index + 1 ? 'bg-purple-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
            ))}
        </div>

        {step < totalSteps ? (
          <button 
            onClick={handleNext} 
            disabled={step === 3 && !selectedTopic}
            className="w-full text-xl font-bold text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-full px-12 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('onboardingNext')}
          </button>
        ) : (
          <button 
            onClick={() => onSelectTopicAndStart(selectedTopic!)} 
            className="w-full text-xl font-bold text-white bg-gradient-to-br from-green-500 to-teal-600 rounded-full px-12 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          >
            {t('onboardingStart')}
          </button>
        )}
      </div>
    </div>
  );
};

export default OnboardingModal;