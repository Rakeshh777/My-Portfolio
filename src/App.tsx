import { useState, useEffect } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Page } from './types';
import Starfield from './components/Starfield';
import Header from './components/Header';
import Footer from './components/Footer';
import LazySkills from './components/LazySkills';

// Page Views
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pageFromHash = window.location.hash.replace('#', '') as Page;
    if (!pageFromHash) return;

    const scrollToHash = () => {
      const element = document.getElementById(pageFromHash);
      if (element) {
        setCurrentPage(pageFromHash);
        element.scrollIntoView({ behavior: 'auto' });
      }
    };

    const frameId = requestAnimationFrame(scrollToHash);
    const timeoutId = window.setTimeout(scrollToHash, 450);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    const element = document.getElementById(page);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY + 30;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  // Handle keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Leave the arrow keys alone while someone is typing or using a shortcut.
      const target = e.target as HTMLElement | null;
      const isTyping = Boolean(target?.closest?.('input, textarea, select, [contenteditable="true"]'));
      if (isTyping || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

      const order: Page[] = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const currentIndex = order.indexOf(currentPage);

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentIndex < order.length - 1) {
          handlePageChange(order[currentIndex + 1]);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentIndex > 0) {
          handlePageChange(order[currentIndex - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, reduceMotion]);

  // Setup intersection observer to update current page indicator on scroll
  useEffect(() => {
    const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -35% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentPage(entry.target.id as Page);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-on-surface overflow-x-hidden font-sans bg-[#050505]">
        {/* Background Celestial Starfield */}
        <Starfield currentPage={currentPage} />

        {/* Persistent Global HUD Top NavBar */}
        <Header currentPage={currentPage} setCurrentPage={handlePageChange} />

        {/* Main Continuous Single Page Scroll Area */}
        <main className="relative min-h-screen w-full z-10 flex flex-col justify-between">
          <div className="flex-1 w-full flex flex-col">
            <section id="home" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <Home setCurrentPage={handlePageChange} />
            </section>
          
            <section id="about" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <About setCurrentPage={handlePageChange} />
            </section>
          
            <section id="experience" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <Experience />
            </section>
          
            <section id="skills" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <LazySkills />
            </section>

            <section id="projects" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <Projects />
            </section>
          
          
            <section id="contact" className="w-full min-h-screen scroll-mt-28 md:scroll-mt-32">
              <Contact />
            </section>
          </div>

          {/* Consistent Global Footer */}
          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}
