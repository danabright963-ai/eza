import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-tight text-gray-900"
            >
              EZA
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
              Plateforme de découverte de produits et de boutiques en République
              du Congo. Consultez les catalogues librement sans créer de compte.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-gray-900">Explorer</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-gray-900">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-gray-900">
                  Catégories
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-gray-900">
                  Boutiques
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-gray-900">
                  Rechercher un produit
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-gray-900">
              Informations et cadre légal
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link to="/about" className="hover:text-gray-900">
                  À propos d’Eza (aperçu)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gray-900">
                  Contact (aperçu)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-gray-900">
                  Conditions d’utilisation (à définir)
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-gray-900">
                  Politique de confidentialité (à définir)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-stone-200 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>EZA — République du Congo · Prix affichés en FCFA.</p>
          <p>Version publique initiale avec données de démonstration.</p>
        </div>
      </div>
    </footer>
  );
}
