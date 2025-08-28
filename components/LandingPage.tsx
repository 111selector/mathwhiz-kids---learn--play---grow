import React, { useState } from 'react';
import { User, Role, SkillLevel } from '../types';
import { GoogleIcon, MicrosoftIcon, StudentIcon, ParentIcon, TeacherIcon, UserCircleIcon, LockIcon, BackIcon } from './Icons';
import { useTranslation, TranslationKey } from '../i18n';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const { t } = useTranslation();
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>(Role.STUDENT);
  const [authProvider, setAuthProvider] = useState<'google' | 'microsoft' | 'email' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const handleSignIn = () => {
    // In a real app, you would validate the email and password against a backend.
    const nameFromEmail = email.split('@')[0];
    const capitalizedName = nameFromEmail ? nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1) : 'Alex';
    
    onLogin({
      name: email ? capitalizedName : 'Alex',
      role: selectedRole,
      isNewUser: true, // This flag triggers the onboarding flow
      progress: {
        skillLevel: SkillLevel.TODDLER,
        xp: 0,
        longestStreak: 0,
      }
    });
  };
  
  const RoleButton = ({ role, label, icon: Icon }: {role: Role, label: string, icon: React.FC<any>}) => (
     <button 
        onClick={() => setSelectedRole(role)}
        className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center space-y-2 ${selectedRole === role ? 'bg-purple-500 border-purple-700 text-white' : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-purple-400'}`}
      >
        <Icon className="w-8 h-8"/>
        <span className="font-bold">{label}</span>
      </button>
  );

  if (authProvider) {
    const providerName = authProvider === 'email' ? '' : authProvider.charAt(0).toUpperCase() + authProvider.slice(1);
    const title = authProvider === 'email' ? t('signInWelcome') : t('signInWithProvider', { provider: providerName });

    return (
       <div className="flex items-center justify-center w-full px-4 animate-fade-in-up">
        <div className="w-full max-w-md p-8 space-y-6 bg-white/80 dark:bg-slate-800/80 rounded-3xl shadow-2xl backdrop-blur-lg">
          <button onClick={() => setAuthProvider(null)} className="flex items-center space-x-2 text-sm text-purple-600 dark:text-purple-400 font-bold hover:underline">
            <BackIcon className="w-5 h-5" />
            <span>{t('back')}</span>
          </button>
          
          <div className="text-center">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white">{title}</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{t('signInContinue')}</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSignIn(); }}>
            <div className="relative">
              <UserCircleIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
              <input 
                type="email" 
                placeholder={t('email')} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-purple-500 focus:ring-purple-500 rounded-lg outline-none transition"
              />
            </div>
            <div className="relative">
              <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
              <input 
                type="password" 
                placeholder={t('password')} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-purple-500 focus:ring-purple-500 rounded-lg outline-none transition"
              />
            </div>
             <div className="text-right text-sm">
                <a href="#" className="font-medium text-purple-600 dark:text-purple-400 hover:underline">
                    {t('forgotPassword')}
                </a>
             </div>
            <button 
              type="submit"
              className="w-full text-xl font-bold text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-full px-12 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              {t('signIn')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full px-4 animate-fade-in-up">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/80 dark:bg-slate-800/80 rounded-3xl shadow-2xl backdrop-blur-lg">
        <div>
          <h2 className="text-3xl font-black text-center text-slate-800 dark:text-white">
            {isSigningUp ? t('signUpCreate') : t('signInWelcome')}
          </h2>
          <p className="mt-2 text-center text-slate-600 dark:text-slate-400">
            {isSigningUp ? t('signUpJoin') : t('signInContinue')}
          </p>
        </div>

        {isSigningUp && (
          <div className="flex justify-center gap-4">
             <RoleButton role={Role.STUDENT} label={t('student')} icon={StudentIcon} />
             <RoleButton role={Role.PARENT} label={t('parent')} icon={ParentIcon} />
             <RoleButton role={Role.TEACHER} label={t('teacher')} icon={TeacherIcon} />
          </div>
        )}
        
        {/* Simplified for demo. In a real app, this would be a full form. */}
        <button 
          onClick={() => {
            if (isSigningUp) {
              handleSignIn(); // Simplified signup
            } else {
              setAuthProvider('email');
            }
          }}
          className="w-full text-xl font-bold text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-full px-12 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
        >
          {isSigningUp ? t('signUpAs', {role: t(selectedRole.toLowerCase() as TranslationKey)}) : t('signIn')}
        </button>

        {!isSigningUp && (
          <>
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300 dark:border-slate-600"></div>
              </div>
              <div className="relative px-2 text-sm bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400">{t('or')}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setAuthProvider('google')} className="flex items-center justify-center w-full px-4 py-2 space-x-2 font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-lg dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500">
                <GoogleIcon className="w-5 h-5" />
                <span>Google</span>
              </button>
              <button onClick={() => setAuthProvider('microsoft')} className="flex items-center justify-center w-full px-4 py-2 space-x-2 font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-lg dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500">
                <MicrosoftIcon className="w-5 h-5" />
                <span>Microsoft</span>
              </button>
            </div>
          </>
        )}
        
        <div className="text-sm text-center">
          <a href="#" onClick={(e) => { e.preventDefault(); setIsSigningUp(!isSigningUp); }} className="font-medium text-purple-600 dark:text-purple-400 hover:underline">
            {isSigningUp ? t('haveAccount') : t('noAccount')}
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;