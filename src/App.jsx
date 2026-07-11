import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import OdishaMapDashboard from './pages/OdishaMapDashboard';
import About from './pages/About';
import Programs from './pages/Programs';
import Impact from './pages/Impact';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NutritionBasket from './pages/NutritionBasket';
import AnganwadiTraining from './pages/AnganwadiTraining';
import AIAnganwadi from './pages/AIAnganwadi';
import Dashboard from './pages/Dashboard';
import { LanguageProvider } from './context/LanguageContext';


// ScrollToTop helper to reset viewport coordinates on route switch and support anchor scrolls
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - 90;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

// Page transition motion wrapper for premium fade and subtle slide up
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ width: '100%', display: 'flex', flexDirection: 'column', flex: 1 }}
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  
  return (
    <>
      <ScrollToTop />
      {/* Premium Navigation Header */}
      {!isDashboard && <Navbar />}

      {/* Main Content Layout */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/odisha" element={<PageWrapper><OdishaMapDashboard /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/what-we-do" element={<PageWrapper><Programs /></PageWrapper>} />
            <Route path="/what-we-do/nutrition-basket" element={<PageWrapper><NutritionBasket /></PageWrapper>} />
            <Route path="/what-we-do/anganwadi-training" element={<PageWrapper><AnganwadiTraining /></PageWrapper>} />
            <Route path="/what-we-do/ai-anganwadi" element={<PageWrapper><AIAnganwadi /></PageWrapper>} />
            <Route path="/impact" element={<PageWrapper><Impact /></PageWrapper>} />
            <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>

      {/* Premium Footer */}
      {!isDashboard && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

