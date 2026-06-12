import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconColor?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'bg-indigo-500',
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
          {change && (
            <p
              className={clsx('mt-1 text-sm font-medium', {
                'text-emerald-600 dark:text-emerald-400': changeType === 'positive',
                'text-red-600 dark:text-red-400': changeType === 'negative',
                'text-slate-500 dark:text-slate-400': changeType === 'neutral',
              })}
            >
              {change}
            </p>
          )}
        </div>
        <div className={clsx('rounded-xl p-3 text-white', iconColor)}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
