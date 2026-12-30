import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../types';
import { Download, ExternalLink, Printer, X, Home, User, Briefcase, Code2, FolderGit2, Mail } from 'lucide-react';
import logo from '../../assets/logo-small.webp';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const resumeFrameRef = useRef<HTMLIFrameElement | null>(null);
  const resumePdfPath = '/Rakesh-CV.pdf';

  const navItems: { label: string; value: Page; icon: typeof Home }[] = [
    { label: 'Home', value: 'home', icon: Home },
    { label: 'About', value: 'about', icon: User },
    { label: 'Experience', value: 'experience', icon: Briefcase },
    { label: 'Skills', value: 'skills', icon: Code2 },
    { label: 'Projects', value: 'projects', icon: FolderGit2 },
    { label: 'Contact', value: 'contact', icon: Mail },
  ];

  const handlePrintResume = () => {
    const resumeWindow = resumeFrameRef.current?.contentWindow;
    if (!resumeWindow) return;

    resumeWindow.focus();
    resumeWindow.print();
  };

  return (
    <>
      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-auto z-50 flex items-center justify-between gap-6 lg:gap-12 rounded-full px-6 md:px-8 py-3 border border-white/10 bg-[#131313]/60 backdrop-blur-xl bg-clip-padding shadow-[0_0_30px_rgba(255,255,255,0.05)]">
        {/* Brand */}
        <div 
          onClick={() => setCurrentPage('home')}
          className="font-headline-sm flex items-center whitespace-nowrap text-lg md:text-xl text-white tracking-tight font-bold cursor-pointer hover:scale-105 transition-transform -ml-1"
        >
          <img src={logo} alt="Rakesh Bhambhani Logo" className="inline-block w-8 h-8 md:w-8 md:h-8 mr-2 rounded-full shrink-0" />
          Rakesh<span className="text-accent font-medium">.Dev</span>
        </div>

        {/* Navigation - Desktop; narrower screens use the bottom bar */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = currentPage === item.value;
            return (
              <button
                key={item.value}
                onClick={() => setCurrentPage(item.value)}
                className={`relative font-label-md text-sm transition-colors duration-300 py-1 px-1 cursor-pointer ${
                  isActive ? 'text-white font-semibold' : 'text-on-surface-variant/75 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Resume Button */}
        <button
          onClick={() => setShowResumeModal(true)}
          className="bg-white text-on-primary px-5 py-2 rounded-full font-label-md text-sm font-semibold hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.15)] cursor-pointer"
        >
          Resume
        </button>
      </header>

      {/* Mobile & Tablet Bottom HUD Bar */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] z-50 flex justify-around items-center rounded-full px-2 sm:px-4 py-3 border border-white/10 bg-[#131313]/80 backdrop-blur-xl shadow-[0_-5px_25px_rgba(0,0,0,0.5)]">
        {navItems.map((item) => {
          const isActive = currentPage === item.value;
          const Icon = item.icon;
          return (
            <button
              key={item.value}
              onClick={() => setCurrentPage(item.value)}
              aria-label={item.label}
              className={`flex items-center gap-1.5 text-xs font-medium py-2 px-2.5 sm:px-3 rounded-full transition-all ${
                isActive ? 'text-accent bg-white/10' : 'text-on-surface-variant/60 hover:text-white'
              }`}
            >
              <Icon className="size-4 shrink-0 sm:hidden" />
              <span className="hidden sm:inline capitalize">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            {/* Close on background click */}
            <div className="absolute inset-0" onClick={() => setShowResumeModal(false)} />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl h-[95vh] glass-card rounded-2xl border border-white/10 bg-[#080808]/95 p-4 md:p-6 shadow-[0_0_50px_rgba(255,255,255,0.05)] z-10"
            >
              <div className="flex border-b border-white/10 pb-4 md:items-center justify-between">
                <div>
                  <h2 className="font-headline-xl text-2xl md:text-3xl font-bold tracking-tight text-white">Resume</h2>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 md:gap-3">
                  <a
                    href={resumePdfPath}
                    download="Rakesh-CV.pdf"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition-all hover:scale-105 hover:bg-white/15 active:scale-95 md:px-4"
                  >
                    <Download className="size-4" /> <span className="hidden sm:inline">Download</span>
                  </a>
                  <a
                    href={resumePdfPath}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition-all hover:scale-105 hover:bg-white/15 active:scale-95 md:px-4"
                  >
                    <ExternalLink className="size-4" /> <span className="hidden sm:inline">Open</span>
                  </a>
                  <button
                    onClick={handlePrintResume}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition-all hover:scale-105 hover:bg-white/15 active:scale-95 cursor-pointer md:px-4"
                  >
                    <Printer className="size-4" /> <span className="hidden sm:inline">Print</span>
                  </button>
                  <button
                    onClick={() => setShowResumeModal(false)}
                    className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white">
                <iframe
                  ref={resumeFrameRef}
                  src={`${resumePdfPath}#toolbar=1&navpanes=0`}
                  title="Rakesh Bhambhani resume PDF"
                  className="h-[85vh] w-full bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
