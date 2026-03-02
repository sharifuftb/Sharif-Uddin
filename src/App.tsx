import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, HelpCircle, Menu, X } from 'lucide-react';
import { HomeScreen, AboutScreen, ProjectsScreen, ContactScreen } from './components/Screens';
import { Screen } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  // Handle scroll to update active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.5 // Trigger when 50% of the section is visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveScreen(entry.target.id as Screen);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'about', 'projects', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Use offset to account for fixed header if needed, but smooth scroll is usually fine
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems: { id: Screen; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Works' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen relative selection:bg-[var(--accent)] selection:text-white scroll-smooth">
      <div className="noise" />
      
      {/* Header */}
      <header className="fixed top-0 left-0 w-full px-6 md:px-12 py-8 flex justify-between items-center z-[100]">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-bold text-2xl tracking-tighter cursor-pointer"
          onClick={() => scrollToSection('home')}
        >
          SHARIF<span className="text-[var(--accent)]">.</span>
        </motion.div>
        
        <div className="hidden md:flex gap-10 items-center glass px-6 py-3 rounded-2xl border-white/5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-all hover:text-[var(--accent)] ${activeScreen === item.id ? 'text-[var(--accent)]' : 'text-[var(--ink)]/60'}`}
            >
              {item.label}
            </button>
          ))}
          <div className="w-[1px] h-4 bg-white/10 mx-2" />
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="text-[var(--ink)]/60 hover:text-[var(--accent)] transition-colors"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="md:hidden flex gap-4 items-center">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-[var(--ink)]">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[var(--ink)]">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] bg-[var(--bg)] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setIsMenuOpen(false);
                }}
                className={`text-5xl font-bold tracking-tighter uppercase ${activeScreen === item.id ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10">
        <section id="home" className="min-h-screen flex items-center">
          <HomeScreen onNavigate={(id) => scrollToSection(id as string)} />
        </section>
        <section id="about" className="min-h-screen flex items-center bg-white/[0.02]">
          <AboutScreen />
        </section>
        <section id="projects" className="min-h-screen flex items-center">
          <ProjectsScreen />
        </section>
        <section id="contact" className="min-h-screen flex items-center bg-white/[0.02]">
          <ContactScreen />
        </section>
      </main>

      {/* Help Button */}
      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-8 right-8 z-[100] w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--ink)] hover:scale-110 transition-transform"
      >
        <HelpCircle size={20} />
      </button>

      {/* Help Overlay */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass p-12 rounded-[2rem] max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-4xl font-display font-bold mb-8">Developer Guide</h3>
              <div className="space-y-6 text-sm opacity-70 leading-relaxed font-light">
                <p>
                  <strong className="text-[var(--accent)] font-mono uppercase tracking-widest text-[10px] block mb-2">Build APK</strong>
                  1. Install Flutter SDK.<br />
                  2. Run: <code className="bg-white/5 px-2 py-1 rounded">flutter build apk --release</code><br />
                  3. Path: <code className="bg-white/5 px-2 py-1 rounded">build/app/outputs/flutter-apk/app-release.apk</code>
                </p>
                <p>
                  <strong className="text-[var(--accent)] font-mono uppercase tracking-widest text-[10px] block mb-2">Sharing</strong>
                  Use Firebase App Distribution, Google Drive, or WeTransfer for free public sharing.
                </p>
                <p>
                  <strong className="text-[var(--accent)] font-mono uppercase tracking-widest text-[10px] block mb-2">Design Note</strong>
                  This UI follows an "Editorial Brutalist" aesthetic, focusing on high-impact typography and minimal but bold elements.
                </p>
              </div>
              <button 
                onClick={() => setShowHelp(false)}
                className="mt-12 w-full bg-[var(--accent)] text-white py-4 rounded-xl font-mono text-[10px] uppercase tracking-widest font-bold"
              >
                Close Guide
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <footer className="fixed bottom-8 left-8 z-[100] hidden md:block">
        <div className="flex gap-4 items-center font-mono text-[10px] uppercase tracking-[0.3em] opacity-30">
          <span>© 2026</span>
          <span className="w-8 h-[1px] bg-white/30" />
          <span>Sharif Uddin</span>
        </div>
      </footer>
    </div>
  );
}
