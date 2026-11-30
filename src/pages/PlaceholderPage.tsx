import { ArrowLeft, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface PlaceholderPageProps {
  title: string;
  subtitle: string;
  plannedScope: readonly string[];
}

export function PlaceholderPage({
  title,
  subtitle,
  plannedScope,
}: PlaceholderPageProps) {
  useDocumentTitle(`${title} — EZA`);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to="/"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Retour à l’accueil</span>
      </Link>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
          <Construction className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-4 text-xs font-medium text-[#0F5C43]">
          Page en préparation — Phase 1 (interface publique)
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
          {subtitle}
        </p>

        <div className="mt-6 border-t border-stone-200 pt-5">
          <h2 className="text-sm font-semibold text-gray-900">
            Éléments prévus dans les prochaines phases :
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
            {plannedScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
