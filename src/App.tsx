import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ResearchIndex from './pages/ResearchIndex';
import ResearchDetail from './pages/ResearchDetail';
import Testimonials from './pages/Testimonials';

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const navState = state as { scrollTo?: string } | null;
    if (!navState?.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, state]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B0F19] dark:text-[#F8FAFC]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/research" element={<ResearchIndex />} />
              <Route path="/research/:slug" element={<ResearchDetail />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </ThemeProvider>
  );
}
