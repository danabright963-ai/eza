import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { StoreDetailPage } from './pages/StoreDetailPage';
import { StoresPage } from './pages/StoresPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryDetailPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/store/:slug" element={<StoreDetailPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />

          <Route
            path="/create-store"
            element={
              <PlaceholderPage
                title="Créer ma boutique sur Eza"
                subtitle="L’inscription des vendeurs et la création de vitrines publiques seront activées lors de l’intégration du backend et de l’authentification."
                plannedScope={[
                  'Création de compte vendeur sécurisée.',
                  'Configuration du nom commercial, de la ville et du quartier en République du Congo.',
                  'Publication d’articles en FCFA avec redirection directe des commandes vers WhatsApp.',
                ]}
              />
            }
          />
          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="À propos d’Eza"
                subtitle="Cette page présentera le fonctionnement d’Eza et sa mission en République du Congo dès que le contenu éditorial définitif sera validé."
                plannedScope={[
                  'Présentation détaillée de la plateforme de découverte.',
                  'Fonctionnement des vitrines indépendantes pour les commerçants locaux.',
                  'Règles de transparence des prix en FCFA et mise en relation WhatsApp.',
                ]}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact"
                subtitle="Les canaux officiels de contact et d’assistance Eza ne sont pas encore définis dans cette phase de développement."
                plannedScope={[
                  'Formulaire de contact pour acheteurs et vendeurs.',
                  'Canaux d’assistance officiels vérifiés.',
                ]}
              />
            }
          />
          <Route
            path="/terms"
            element={
              <PlaceholderPage
                title="Conditions d’utilisation"
                subtitle="Espace réservé : le texte juridique des conditions d’utilisation d’Eza n’est pas encore défini."
                plannedScope={[
                  'Règles d’utilisation de la plateforme de découverte.',
                  'Engagements des vendeurs et politique de publication des produits.',
                ]}
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <PlaceholderPage
                title="Politique de confidentialité"
                subtitle="Espace réservé : la politique de confidentialité définitive sera publiée avant l’ouverture des comptes utilisateurs."
                plannedScope={[
                  'Traitement des données des vendeurs inscrits.',
                  'Notice sur l’absence de compte obligatoire pour la navigation acheteur.',
                ]}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
