import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, Star, ChevronDown } from 'lucide-react';
import { Page } from '../types';
import portrait from '../../assets/portrait.webp';

const typedRoles = ['<Developer>', '<Engineer>'];
const typeSpeedMs = 90;
const deleteSpeedMs = 45;
const holdDelayMs = 1000;

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const currentRole = typedRoles[roleIndex];
    const isComplete = typedRole === currentRole;
    const isEmpty = typedRole.length === 1;
    const delay = isComplete && !isDeleting
      ? holdDelayMs
      : isDeleting
        ? deleteSpeedMs
        : typeSpeedMs;

    const timeoutId = window.setTimeout(() => {
      if (isComplete && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (isEmpty && isDeleting) {
        setIsDeleting(false);
        setRoleIndex((currentIndex) => (currentIndex + 1) % typedRoles.length);
        return;
      }

      const nextLength = typedRole.length + (isDeleting ? -1 : 1);
      setTypedRole(currentRole.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [isDeleting, reduceMotion, roleIndex, typedRole]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 md:py-32"
    >
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)] pointer-events-none" />

      {/* Main Grid Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8 min-h-[calc(100vh-14rem)]">
        
        {/* Left Side: Title */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="lg:col-span-4 flex flex-col items-start lg:items-start text-left lg:text-left order-1 lg:order-1"
        >
          <div className="space-y-4">
            <h1 className="font-headline-xl text-4xl md:text-5xl xl:text-7xl font-extrabold text-white tracking-tighter leading-none filter drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]">
              Full Stack<br className="hidden lg:block" /> Engineer
            </h1>
            <p className="font-label-md text-xs md:text-sm tracking-[0.25em] text-on-surface-variant/90 uppercase font-medium">
              Vue, Nuxt, React &amp; Node.js
            </p>
          </div>
          
          {/* Decorative Icon */}
          <div className="mt-8 lg:mt-12 text-secondary/30 hidden lg:block animate-pulse">
            <Sparkles className="size-10" />
          </div>
        </motion.div>

        {/* Center: Portrait with Constellation Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.9, type: 'spring' }}
          className="lg:col-span-4 flex justify-center order-2 lg:order-2"
        >
          <div className="relative group">
            {/* Ambient background glow */}
            <div className="absolute -inset-4 rounded-full bg-radial from-white/10 to-transparent blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-1000" />

            {/* Orbiting mini star icons */}
            <div className="absolute -top-6 -left-6 text-white/40 animate-bounce">
              <Star className="size-6 fill-white/10" />
            </div>
            <div className="absolute -bottom-6 -right-6 text-white/30 animate-pulse [animation-delay:1s]">
              <Sparkles className="size-5" />
            </div>

            {/* Circular Portrait Image Container */}
            <div className="w-60 h-60 md:w-72 md:h-72 lg:w-64 lg:h-64 xl:w-96 xl:h-96 rounded-full border border-white/10 overflow-hidden bg-[#0a0a0a] shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:border-white/20 transition-all duration-700 hover:scale-[1.02]">
              <img
                src={portrait}
                alt="Rakesh Bhambhani"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-95 contrast-105 group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Description */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="lg:col-span-4 flex flex-col items-start order-3 lg:order-3"
        >
          <div className="space-y-6 max-w-sm">
            <div className="space-y-3">
              <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-1 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]" aria-label={typedRoles[roleIndex]}>
                <span className="inline-block min-w-[8.5ch]">{reduceMotion ? typedRoles[roleIndex] : typedRole}</span>
                {/* <span className="inline-block h-7 md:h-9 w-px bg-white/80 animate-pulse" aria-hidden="true" /> */}
              </h2>
              <p className="font-body-lg text-sm md:text-base text-on-surface-variant/80 leading-relaxed font-normal">
                Software engineer with 4+ years of experience building web applications. I own features from requirements to production, modernize platforms, and help teams adopt AI-assisted development.
              </p>
            </div>

            {/* <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-white/20" />
              <p className="font-label-md text-xs text-secondary italic">
                Synthesizing tech &amp; art
              </p>
            </div> */}
          </div>
        </motion.div>

      </div>

      {/* Descend Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ delay: 0.6, repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
        onClick={() => setCurrentPage('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 cursor-pointer transition-opacity"
      >
        <span className="font-label-sm text-[10px] tracking-[0.2em] uppercase text-on-surface-variant font-semibold">Scroll</span>
        <ChevronDown className="size-4 text-on-surface-variant" />
      </motion.div>
    </motion.section>
  );
}
