import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  icon?: ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  icon,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-stone-100 text-stone-600">
        {icon ?? <SearchX className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-600">
        {description}
      </p>
      {actionLabel && actionTo ? (
        <div className="mt-6">
          <Link
            to={actionTo}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#0F5C43] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B4734] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
