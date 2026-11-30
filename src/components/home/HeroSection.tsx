import { useState, type FormEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export function HeroSection() {
  const [query, setQuery] = useState('');
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <section className="border-b border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#0F5C43]">
            République du Congo · Découverte multi-boutiques
          </p>

          <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Découvrez des produits et des boutiques locales sur Eza
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Parcourez les articles disponibles par catégorie, comparez les prix
            en FCFA et explorez les vitrines de vendeurs situés près de chez
            vous, sans créer de compte.
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Rechercher sur Eza"
            className="mt-7 flex w-full max-w-xl flex-col gap-2.5 sm:flex-row"
          >
            <label htmlFor="hero-search-input" className="sr-only">
              Rechercher un produit, une boutique ou une catégorie
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                id="hero-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Produit, boutique ou catégorie…"
                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0F5C43] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0B4734] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
            >
              Rechercher
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/categories"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-900 transition-colors hover:text-[#0F5C43]"
            >
              <span>Explorer les catégories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <span className="text-stone-300" aria-hidden="true">
              /
            </span>
            <Link
              to="/stores"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              <span>Voir les boutiques</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 lg:aspect-auto">
            {!imageError ? (
              <img
                src="/src/assets/images/hero_eza_showcase_1795883506486.jpg"
                alt="Sélection de produits de mode, audio, soins et décoration sur un comptoir clair"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full min-h-60 items-center justify-center bg-stone-100 p-8 text-center">
                <p className="text-sm font-medium text-stone-600">
                  Vitrine multi-boutiques EZA · République du Congo
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
