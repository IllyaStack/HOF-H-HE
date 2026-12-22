import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { MapPage } from './pages/MapPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ComparePage } from './pages/ComparePage';
import { BookingPage } from './pages/BookingPage';
import { OwnersPage } from './pages/OwnersPage';

function ScrollAndMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const titles: Record<string, string> = {
      '/': 'HOF & HÖHE – Dein nächstes Zuhause wartet.',
      '/wohnungen': 'Wohnungskatalog – HOF & HÖHE',
      '/karte': 'Interaktive Karte – HOF & HÖHE',
      '/favoriten': 'Favoriten – HOF & HÖHE',
      '/vergleich': 'Wohnungsvergleich – HOF & HÖHE',
      '/besichtigung': 'Besichtigung buchen – HOF & HÖHE',
      '/fuer-eigentuemer': 'Für Eigentümer – HOF & HÖHE',
    };

    if (titles[pathname]) {
      document.title = titles[pathname];
    } else if (pathname.startsWith('/wohnungen/')) {
      document.title = 'Objektdetails & Grundriss – HOF & HÖHE';
    } else if (pathname.startsWith('/besichtigung/')) {
      document.title = 'Besichtigung vereinbaren – HOF & HÖHE';
    }
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollAndMeta />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/wohnungen" element={<CatalogPage />} />
            <Route path="/karte" element={<MapPage />} />
            <Route path="/wohnungen/:slug" element={<PropertyDetailPage />} />
            <Route path="/favoriten" element={<FavoritesPage />} />
            <Route path="/vergleich" element={<ComparePage />} />
            <Route path="/besichtigung" element={<BookingPage />} />
            <Route path="/besichtigung/:slug" element={<BookingPage />} />
            <Route path="/fuer-eigentuemer" element={<OwnersPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
