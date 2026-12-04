import { lazy, Suspense, useEffect, useState, useTransition } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';

// Code-splitting: pages load only when visited
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));

export default function App() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [isPending, startTransition] = useTransition();

  // Transition: keep the old page visible (dimmed) while the next one loads
  useEffect(() => {
    startTransition(() => setDisplayLocation(location));
  }, [location]);

  useEffect(() => {
    document.title = location.pathname === '/projects' ? 'Projects | My Portfolio' : 'Home | My Portfolio';
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      <main className={isPending ? 'pending' : ''}>
        <Suspense fallback={<p className="container page">Loading…</p>}>
          <Routes location={displayLocation}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="*" element={<p className="container page">Page not found.</p>} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
