import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';

function ScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }));
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return <><ScrollReset /><Header /><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/tentang" element={<About />} />
    <Route path="/galeri" element={<Gallery />} />
    <Route path="/kontak" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Routes></main><Footer /><WhatsAppButton /></>;
}
