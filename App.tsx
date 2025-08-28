import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { SkillLevel, Topic, User, Role } from './types';
import { CORRECT_ANSWERS_TO_LEVEL_UP, SKILL_LEVEL_CONFIG, XP_PER_CORRECT_ANSWER, TOPICS_CONFIG } from './constants';
import LoginPage from './components/LandingPage';
import QuizView from './components/QuizView';
import ProgressBar from './components/ProgressBar';
import { StarIcon, SunIcon, MoonIcon, UserCircleIcon, LogoutIcon, BookOpenIcon, HomeIcon, LanguageIcon, FireIcon, TrophyIcon, BackIcon } from './components/Icons';
import { useTranslation, TranslationKey } from './i18n';
import { LANGUAGES } from './i18n';
import OnboardingModal from './components/OnboardingModal';

type View = 'login' | 'dashboard' | 'quiz' | 'handouts';
type Language = keyof typeof LANGUAGES;

const App: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('login');
  
  const [currentTopic, setCurrentTopic] = useState<Topic>(Topic.COUNTING);
  
  const [correctAnswersInRow, setCorrectAnswersInRow] = useState(0);
  const [xp, setXp] = useState(0);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.TODDLER);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setSkillLevel(loggedInUser.progress.skillLevel);
    setXp(loggedInUser.progress.xp);
    setLongestStreak(loggedInUser.progress.longestStreak);
    if (loggedInUser.isNewUser) {
      setShowOnboarding(true);
    }
    setView('dashboard');
  };

  const handleStartFromOnboarding = (topic: Topic) => {
    handleSelectTopic(topic);
    setShowOnboarding(false);
    // In a real app, you'd set user.isNewUser = false here and save it.
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
    setCorrectAnswersInRow(0);
    setXp(0);
    setSkillLevel(SkillLevel.TODDLER);
    setStreak(0);
    setLongestStreak(0);
  };

  const handleSelectTopic = (topic: Topic) => {
    setCurrentTopic(topic);
    setCorrectAnswersInRow(0); // Reset progress for the new topic
    setStreak(0); // Reset streak for new topic
    setView('quiz');
  };
  
  const handleSelectSkillLevel = (level: SkillLevel) => {
    setSkillLevel(level);
    // For a smoother onboarding, we don't reset XP when level is changed from the modal
    if (!showOnboarding) {
        setCorrectAnswersInRow(0); 
        setXp(0);
    }
  };

  const handleLevelUp = useCallback(() => {
    const skillLevels = Object.values(SkillLevel);
    const currentLevelIndex = skillLevels.indexOf(skillLevel);
    if (currentLevelIndex < skillLevels.length - 1) {
      setSkillLevel(skillLevels[currentLevelIndex + 1]);
    }
    setCorrectAnswersInRow(0);
  }, [skillLevel]);

  const handleCorrectAnswer = useCallback(() => {
    setXp(prevXp => prevXp + XP_PER_CORRECT_ANSWER);
    const newCorrectCount = correctAnswersInRow + 1;
    if (newCorrectCount >= CORRECT_ANSWERS_TO_LEVEL_UP) {
      handleLevelUp();
    } else {
      setCorrectAnswersInRow(newCorrectCount);
    }
    const newStreak = streak + 1;
    setStreak(newStreak);
    if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
        // In a real app, you would save this to the user profile.
    }
  }, [correctAnswersInRow, handleLevelUp, streak, longestStreak]);

  const handleIncorrectAnswer = useCallback(() => {
    setCorrectAnswersInRow(0);
    setStreak(0);
  }, []);

  const Header = () => (
    <header className="w-full max-w-5xl mx-auto absolute top-0 left-0 right-0 p-4 z-20">
      <div className="flex justify-between items-center bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-full shadow-lg p-2 px-6">
        <h1 className="text-xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
          {t('appName')}
        </h1>
        {user && (
          <div className="flex items-center space-x-1 md:space-x-2">
             <div className={`hidden md:block px-4 py-1 rounded-full text-white font-bold text-sm ${SKILL_LEVEL_CONFIG[skillLevel].color}`}>
              {t(SKILL_LEVEL_CONFIG[skillLevel].name)}
            </div>
            <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-600 font-bold px-3 py-1 rounded-full">
              <StarIcon className="w-5 h-5" />
              <span>{xp}</span>
            </div>
            <button onClick={() => setView('dashboard')} title={t('dashboard')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <HomeIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            </button>
            <button onClick={() => setView('handouts')} title={t('handouts')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <BookOpenIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            </button>
            <div className="relative" ref={langDropdownRef}>
              <button onClick={() => setIsLangDropdownOpen(prev => !prev)} title={t('changeLanguage')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <LanguageIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-700 rounded-lg shadow-xl py-1 z-30">
                  {Object.entries(LANGUAGES).map(([code, name]) => (
                    <a
                      href="#"
                      key={code}
                      onClick={(e) => {
                        e.preventDefault();
                        setLanguage(code as Language);
                        setIsLangDropdownOpen(false);
                      }}
                      className={`block px-4 py-2 text-sm font-semibold ${language === code ? 'bg-purple-500 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-purple-100 dark:hover:bg-slate-600'}`}
                    >
                      {name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <button onClick={toggleTheme} title={t(theme === 'light' ? 'switchToDarkMode' : 'switchToLightMode')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {theme === 'light' ? <MoonIcon className="w-6 h-6 text-slate-600" /> : <SunIcon className="w-6 h-6 text-yellow-400" />}
            </button>
            <button onClick={handleLogout} title={t('logout')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <LogoutIcon className="w-6 h-6 text-red-500" />
            </button>
          </div>
        )}
      </div>
    </header>
  );

  const Dashboard = ({ currentSkillLevel, onSelectSkillLevel }: { currentSkillLevel: SkillLevel, onSelectSkillLevel: (level: SkillLevel) => void }) => (
     <div className="w-full max-w-4xl p-8 text-center animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mb-2">{t('welcome')}, {user?.name}!</h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">{t('learnToday')}</p>
                
        <div className="flex justify-center gap-4 md:gap-6 my-8">
            <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex-1 flex flex-col items-center justify-center text-center">
                <div className="text-orange-500 mb-2">
                    <FireIcon className="w-10 h-10" />
                </div>
                <span className="text-4xl font-black text-slate-700 dark:text-slate-100">{streak}</span>
                <span className="font-bold text-slate-500 dark:text-slate-400">{t('currentStreak')}</span>
            </div>
            <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex-1 flex flex-col items-center justify-center text-center">
                <div className="text-amber-500 mb-2">
                    <TrophyIcon className="w-10 h-10" />
                </div>
                <span className="text-4xl font-black text-slate-700 dark:text-slate-100">{longestStreak}</span>
                <span className="font-bold text-slate-500 dark:text-slate-400">{t('longestStreak')}</span>
            </div>
        </div>

        <div className="w-full mt-8 mb-6 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-4 text-center">{t('changeSkillLevel')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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

        <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mt-8 mb-4 text-center">{t('chooseTopic')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Object.entries(TOPICS_CONFIG).map(([topicKey, topicConfig]) => (
                <button
                    key={topicKey}
                    onClick={() => handleSelectTopic(topicKey as Topic)}
                    className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl dark:shadow-slate-700/50 hover:-translate-y-1 transition-transform duration-300"
                >
                    <span className="text-xl font-bold text-slate-700 dark:text-slate-200">{t(topicConfig.name)}</span>
                </button>
            ))}
        </div>
    </div>
  );

  const Handouts = ({ onBack }: { onBack: () => void }) => (
    <div className="w-full max-w-4xl p-8 bg-white/80 dark:bg-slate-800/80 rounded-3xl shadow-2xl backdrop-blur-lg animate-fade-in-up">
      <button onClick={onBack} className="flex items-center space-x-2 mb-6 text-sm text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/50 font-bold px-4 py-2 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800/80 transition-colors">
        <BackIcon className="w-5 h-5" />
        <span>{t('backToDashboard')}</span>
      </button>
      <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-2">{t('handoutsTitle')}</h2>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">{t('handoutsDescription')}</p>

      <div className="space-y-4">
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200">{t('nurseryTitle')}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t('nurseryDesc')}</p>
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200">{t('elementaryTitle')}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t('elementaryDesc')}</p>
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200">{t('middleSchoolTitle')}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t('middleSchoolDesc')}</p>
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200">{t('highSchoolTitle')}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t('highSchoolDesc')}</p>
        </div>
      </div>
    </div>
  );

  const renderView = () => {
    switch(view) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'dashboard':
        return user ? <Dashboard currentSkillLevel={skillLevel} onSelectSkillLevel={handleSelectSkillLevel} /> : <LoginPage onLogin={handleLogin} />;
      case 'quiz':
        return <QuizView skillLevel={skillLevel} topic={currentTopic} onCorrectAnswer={handleCorrectAnswer} onIncorrectAnswer={handleIncorrectAnswer} onBackToDashboard={() => setView('dashboard')} />;
      case 'handouts':
        return <Handouts onBack={() => setView('dashboard')} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };
  
  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200">
      <div className="fixed inset-0 -z-10 h-full w-full bg-white dark:bg-slate-900 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:42px_42px]"></div>
      <Header />
      <main className="w-full min-h-screen flex flex-col items-center justify-center p-4 pt-28 md:pt-32 relative">
        {renderView()}
      </main>
      {showOnboarding && user && (
        <OnboardingModal
          user={user}
          currentSkillLevel={skillLevel}
          onSelectSkillLevel={handleSelectSkillLevel}
          onSelectTopicAndStart={handleStartFromOnboarding}
        />
      )}
    </div>
  );
};

export default App;