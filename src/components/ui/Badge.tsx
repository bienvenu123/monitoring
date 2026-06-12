import clsx from 'clsx';

const variants: Record<string, string> = {
  default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  purple: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function statusBadge(value: unknown): { variant: keyof typeof variants; label: string } {
  const str = String(value ?? '').toLowerCase();
  if (['on', 'true', 'active', 'online', 'resolved'].includes(str))
    return { variant: 'success', label: String(value) };
  if (['off', 'false', 'inactive', 'offline'].includes(str))
    return { variant: 'default', label: String(value) };
  if (['error', 'critical', 'high', 'revoked'].includes(str))
    return { variant: 'danger', label: String(value) };
  if (['medium', 'warning', 'anomaly'].includes(str))
    return { variant: 'warning', label: String(value) };
  if (['low', 'manual', 'sensor'].includes(str))
    return { variant: 'info', label: String(value) };
  return { variant: 'default', label: String(value ?? '-') };
}
