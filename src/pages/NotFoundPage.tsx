import { EmptyState } from '../components/ui/EmptyState';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page introuvable — EZA');

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <EmptyState
        title="Page introuvable"
        description="L’adresse demandée ne correspond à aucune page publique sur Eza."
        actionLabel="Revenir à l’accueil"
        actionTo="/"
      />
    </div>
  );
}
