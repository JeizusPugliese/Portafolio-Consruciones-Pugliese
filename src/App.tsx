import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Seo from './components/seo/Seo';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <Seo />
      <ScrollManager />
      <Suspense
        fallback={
          <div className="container py-24 text-sm font-semibold uppercase tracking-[0.22em] text-ink-600">
            Cargando contenido
          </div>
        }
      >
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/portafolio" element={<PortfolioPage />} />
            <Route path="/portafolio/:slug" element={<ProjectDetailPage />} />
            <Route path="/proceso" element={<ProcessPage />} />
            <Route path="/testimonios" element={<TestimonialsPage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
