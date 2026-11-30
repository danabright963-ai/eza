import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/categories', label: 'Catégories', end: false },
  { to: '/stores', label: 'Boutiques', end: false },
  { to: '/search', label: 'Recherche', end: false },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="font-display text-xl font-bold tracking-tight text-gray-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C43]"
        >
          EZA
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C43] ${
                  isActive
                    ? 'border-[#0F5C43] text-gray-900'
                    : 'border-transparent text-gray-600 hover:border-stone-300 hover:text-gray-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex shrink-0">
          <Link
            to="/create-store"
            className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[#0F5C43] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0B4734] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            Créer ma boutique
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/search"
            onClick={closeMenu}
            aria-label="Rechercher sur EZA"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 text-gray-800 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-xl px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF6F3] text-[#0F5C43]'
                        : 'text-gray-700 hover:bg-stone-100 hover:text-gray-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-stone-200 pt-4">
            <Link
              to="/create-store"
              onClick={closeMenu}
              className="flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0F5C43] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B4734]"
            >
              Créer ma boutique
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
