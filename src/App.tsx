import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/ErrorBoundary';

// Regular imports for critical pages
import Home from './pages/Home';

// Lazy load non-critical pages for better performance
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading component with animation
const PageLoader = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 flex items-center justify-center"
  >
    <div className="relative">
      {/* Animated loading ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 border-4 border-slate-700 border-t-primary rounded-full"
      />
      
      {/* Center pulse */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full" />
      </motion.div>

      {/* Loading text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 20 }}
        transition={{ delay: 0.3 }}
        className="text-center text-slate-400 text-sm font-medium mt-8"
      >
        Loading...
      </motion.p>
    </div>
  </motion.div>
);

// Route transition wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 20 }}
    transition={{
      duration: 0.5,
      ease: [0.23, 0.86, 0.39, 0.96],
    }}
  >
    {children}
  </motion.div>
);

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
};

// Route configuration for better maintainability
const routes = [
  { path: '/', element: <Home />, label: 'Home' },
  { path: '/about', element: <About />, label: 'About' },
  { path: '/services', element: <Services />, label: 'Services' },
  { path: '/products', element: <Products />, label: 'Products' },
  { path: '/contact', element: <Contact />, label: 'Contact' },
];

// Main App content component
const AppContent = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {routes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <PageTransition>
                  <Suspense fallback={<PageLoader />}>
                    <ErrorBoundary>
                      {route.element}
                    </ErrorBoundary>
                  </Suspense>
                </PageTransition>
              }
            />
          ))}
          
          {/* 404 Route */}
          <Route
            path="*"
            element={
              <PageTransition>
                <Suspense fallback={<PageLoader />}>
                  <ErrorBoundary>
                    <NotFound />
                  </ErrorBoundary>
                </Suspense>
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
};

// Main App component
function App() {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Set initial load flag
    setIsInitialLoad(false);

    // Optimize image loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            img.src = img.dataset.src || img.src;
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach((img) => imageObserver.observe(img));
    }

    // Prevent layout shift
    document.documentElement.style.scrollBehavior = 'smooth';

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100 overflow-x-hidden">
        {/* Background elements */}
        <div className="fixed inset-0 pointer-events-none -z-10">
          {/* Animated background orbs */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 right-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 left-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
          />
        </div>

        {/* Header */}
        <Navbar />

        {/* Main content */}
        <main className="flex-grow relative z-10">
          <ErrorBoundary>
            <AppContent />
          </ErrorBoundary>
        </main>

        {/* Footer */}
        <Footer />

        {/* Initial load animation */}
        <AnimatePresence>
          {isInitialLoad && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 bg-slate-950 z-50 pointer-events-none"
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;