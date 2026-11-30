import { Store } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SellerInvitationSection() {
  return (
    <section
      aria-labelledby="seller-invitation-heading"
      className="border-t border-stone-200 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#0F5C43]">
              <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Espace vendeurs</span>
            </div>
            <h2
              id="seller-invitation-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
            >
              Ouvrez votre boutique en ligne sur Eza
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Vous vendez à Brazzaville, Pointe-Noire ou ailleurs en République
              du Congo ? Créez votre vitrine publique sous votre nom commercial,
              publiez vos articles en FCFA et recevez directement les demandes
              de commande sur WhatsApp.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/create-store"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0F5C43] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#0B4734] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43] sm:w-auto"
            >
              Créer ma boutique
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
