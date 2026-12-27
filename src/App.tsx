import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BreakfastPage } from './pages/BreakfastPage';
import { VegMenuPage } from './pages/VegMenuPage';
import { NonVegMenuPage } from './pages/NonVegMenuPage';
import { WeddingsPage } from './pages/WeddingsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
};

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const isWeddings = pathname === '/weddings';

  return (
    <>
      <ScrollToTop />
      {!isWeddings && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/breakfast" element={<BreakfastPage />} />
          <Route path="/veg-menu" element={<VegMenuPage />} />
          <Route path="/non-veg-menu" element={<NonVegMenuPage />} />
          <Route path="/weddings" element={<WeddingsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isWeddings && <Footer />}
    </>
  );
};

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
