import { useEffect, useState } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Timeline from './sections/Timeline';
import MusicPlayer from './sections/MusicPlayer';
import Galeria from './sections/Galeria';
import Videos from './sections/Videos';
import Termometro from './sections/Termometro';
import Doacao from './sections/Doacao';
import RegistroMoral from './sections/RegistroMoral';
import MuroHonra from './sections/MuroHonra';
import Manifesto from './sections/Manifesto';
import Footer from './sections/Footer';
import Chatbot from './sections/Chatbot';
import ScrollProgress from './components/ScrollProgress';
import AuthModal from './components/AuthModal';
import { Toaster } from 'sonner';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navigation scrollY={scrollY} />
      <main>
        <Hero />
        <Timeline />
        <MusicPlayer />
        <Galeria />
        <Videos />
        <Termometro />
        <Doacao />
        <RegistroMoral />
        <MuroHonra />
        <Manifesto />
      </main>
      <Footer />
      <Chatbot />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <Toaster position="top-center" richColors />

      {/* Auth Toggle (Temporary for testing/access) */}
      <button
        onClick={() => setIsAuthModalOpen(true)}
        className="fixed top-24 left-6 z-50 px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-xs font-medium text-[#2D5016] shadow-sm hover:bg-white transition-all"
      >
        Doador Login
      </button>
    </div>
  );
}

export default App;
