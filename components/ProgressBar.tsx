import React from 'react';
import { StarIcon } from './Icons';
import { useTranslation } from '../i18n';

interface ProgressBarProps {
  value: number;
  max: number;
  colorClass: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, colorClass }) => {
  const { t } = useTranslation();
  const percentage = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className="w-full max-w-2xl mb-4">
      <div className="flex justify-between items-center mb-1 text-slate-600 dark:text-slate-400 font-bold">
        <span>{t('topicProgress')}</span>
        <span className="flex items-center">
            <StarIcon className="w-5 h-5 text-yellow-400 mr-1" />
            {value} / {max}
        </span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 shadow-inner">
        <div
          className={`h-4 rounded-full ${colorClass} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;