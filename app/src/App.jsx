import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PageNext from './components/PageNext.jsx';
import Home from './pages/Home.jsx';
import Diwali2026 from './pages/Diwali2026.jsx';
import Gallery from './pages/Gallery.jsx';
import Videos from './pages/Videos.jsx';
import Sponsors from './pages/Sponsors.jsx';
import Contact from './pages/Contact.jsx';

const titles = {
  '/': 'Dharmik Fusion Cultural Club',
  '/diwali-2026': 'Diwali 2026 · Dharmik Fusion Cultural Club',
  '/gallery': 'Gallery · Dharmik Fusion Cultural Club',
  '/videos': 'Videos · Dharmik Fusion Cultural Club',
  '/sponsors': 'Sponsors · Dharmik Fusion Cultural Club',
  '/contact': 'Contact · Dharmik Fusion Cultural Club',
};

export default function App() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[path] || titles['/'];
  }, [path]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diwali-2026" element={<Diwali2026 />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <PageNext />
      </main>
      <Footer />
    </>
  );
}
