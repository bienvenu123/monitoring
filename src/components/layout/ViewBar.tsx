import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface ViewBarProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export function ViewBar({ title, subtitle, breadcrumbs, actions }: ViewBarProps) {
  return (
    <div className="mb-6">
      <nav className="mb-3 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
        <Link
          to="/dashboard"
          className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          <Home className="h-3.5 w-3.5" />
        </Link>
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5" />
            {crumb.path ? (
              <Link
                to={crumb.path}
                className="hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {crumb.label}
              </Link>
            ) : (
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {crumb.label}
              </span>
            )}
          </span>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
