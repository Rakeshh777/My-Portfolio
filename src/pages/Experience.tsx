import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Award, School, X, Star, Calendar, CheckCircle, Flame } from 'lucide-react';

type HighlightGroup = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

const HIGHLIGHTS: Record<string, HighlightGroup> = {
  truecaller: {
    role: 'Software Engineer - Web',
    company: 'Truecaller',
    period: '2022 - Present',
    highlights: [
      'Frontend ownership',
      'POC responsibilities',
      'Architecture',
      'Framework migration',
      'Salesforce integration',
      'Testing strategy',
      'CI/CD automation',
      'Engineering standards',
    ],
  },
  castAndCrew: {
    role: 'Software Engineer',
    company: 'Cast & Crew',
    period: '2020 - 2022',
    highlights: [
      'Feature implementation',
      'React/Vue development',
      'Full Stack development',
      'Performance tuning',
      'Collaboration',
    ],
  },
};

export default function Experience() {
  const [showCertificate, setShowCertificate] = useState(false);
  const [activeHighlight, setActiveHighlight] = useState<HighlightGroup | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center py-28 md:py-32 px-6 md:px-16"
    >
      {/* Title Section */}
      <div className="max-w-[960px] w-full text-center mb-16 z-10 space-y-4">
        <h1 className="font-headline-xl text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight select-none filter drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]">
          Professional Odyssey
        </h1>
        <p className="text-on-surface-variant/80 font-body-lg text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-normal">
          Tracing the non-linear path of engineering excellence and academic rigor across the global tech landscape.
        </p>
      </div>

      {/* Interactive Path Container */}
      <div className="relative w-full max-w-[1000px] min-h-[900px] md:min-h-[1100px] flex flex-col justify-between">
        
        {/* SVG S-Curve Path - Hidden on Mobile for pure responsiveness */}
        <div className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
          <svg className="w-full h-full" viewBox="0 0 1000 1100" fill="none" preserveAspectRatio="none">
            {/* Animated Dashed Path */}
            <motion.path
              d="M 500 50 C 750 200, 800 350, 800 500 C 800 650, 200 600, 200 800 C 200 950, 450 1050, 500 1050"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              animate={{ strokeDashoffset: [-200, 0] }}
              transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
            />
          </svg>
        </div>

        {/* Node 1: Truecaller (Top Right on desktop, top on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:absolute md:top-[5%] md:right-[5%] w-full md:max-w-md z-10 mb-8 md:mb-0"
        >
          <div className="glass-card p-6 rounded-xl border border-white/10 bg-[#080808]/70 backdrop-blur-xl hover:border-white/25 hover:scale-[1.02] transition-all duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">Current Station</span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                  <Star className="size-3 fill-white" /> 2022 - Present
                </span>
              </div>
              <h3 className="text-white text-xl font-bold font-headline-lg-mobile mt-1">Software Engineer - Web</h3>
              <p className="text-secondary text-sm font-semibold">Truecaller</p>
              <p className="text-on-surface-variant/70 text-xs flex items-center gap-1.5 font-medium">
                <MapPin className="size-3.5 text-secondary" /> Bangalore, India (Onsite)
              </p>
              <div className="h-px bg-white/5 my-1" />
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Engineering high-performance, visually polished, and scalable web apps. Led performance optimization across global web client interfaces.
              </p>
              <button
                onClick={() => setActiveHighlight(HIGHLIGHTS.truecaller)}
                className="text-white text-xs font-semibold hover:text-secondary hover:underline decoration-secondary transition-colors cursor-pointer self-end mt-1"
              >
                Highlights
              </button>
            </div>
          </div>
        </motion.div>

        {/* Node 2: Cast & Crew (Center Left on desktop, middle on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:absolute md:top-[40%] md:left-[5%] w-full md:max-w-md z-10 mb-8 md:mb-0"
        >
          <div className="glass-card p-6 rounded-xl border border-white/10 bg-[#080808]/70 backdrop-blur-xl hover:border-white/25 hover:scale-[1.02] transition-all duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">Previous Station</span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-on-surface-variant">
                  2020 - 2022
                </span>
              </div>
              <h3 className="text-white text-xl font-bold font-headline-lg-mobile mt-1">Software Engineer</h3>
              <p className="text-secondary text-sm font-semibold">Cast &amp; Crew</p>
              <p className="text-on-surface-variant/70 text-xs flex items-center gap-1.5 font-medium">
                <MapPin className="size-3.5 text-secondary" /> Hyderabad, India (Onsite)
              </p>
              <div className="h-px bg-white/5 my-1" />
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Owned end-to-end features, conducted critical core React framework upgrades, and resolved cross-functional performance challenges.
              </p>
              <button
                onClick={() => setActiveHighlight(HIGHLIGHTS.castAndCrew)}
                className="text-white text-xs font-semibold hover:text-secondary hover:underline decoration-secondary transition-colors cursor-pointer self-end mt-1"
              >
                Highlights
              </button>
            </div>
          </div>
        </motion.div>

        {/* Node 3: Truba Institute (Bottom Center on desktop, bottom on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:absolute md:bottom-[5%] md:left-1/2 md:-translate-x-1/2 w-full md:max-w-md z-10"
        >
          <div className="glass-card p-6 rounded-xl border border-white/10 bg-[#080808]/70 backdrop-blur-xl hover:border-white/25 hover:scale-[1.02] transition-all duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] overflow-hidden">
            <div className="absolute -top-6 -right-6 text-white/5 opacity-10">
              <School className="size-24" />
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">Academic Foundation</span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-on-surface-variant">
                  Graduated 2019
                </span>
              </div>
              <h3 className="text-white text-xl font-bold font-headline-lg-mobile mt-1">Bachelor of Engineering</h3>
              <p className="text-secondary text-sm font-semibold">Truba Institute of Engineering and IT</p>
              <p className="text-on-surface-variant/70 text-xs flex items-center gap-1.5 font-medium">
                <MapPin className="size-3.5 text-secondary" /> Bhopal, Madhya Pradesh, India
              </p>
              {/* <div className="h-px bg-white/5 my-1" />
              <div className="mt-2 flex gap-4">
                <button
                  onClick={() => setShowCertificate(true)}
                  className="flex items-center gap-2 text-white hover:text-secondary text-xs font-semibold hover:underline decoration-secondary transition-all cursor-pointer"
                >
                  <Award className="size-4 text-secondary" /> View Certificate
                </button>
              </div> */}
            </div>
          </div>
        </motion.div>

      </div>

      {/* Experience Metrics Stats Grid */}
      <div className="max-w-[960px] w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-20 z-10">
        <div className="glass-card rounded-xl flex flex-col gap-3 border-l-4 border-white bg-[#080808]/50 p-6 shadow-md">
          <p className="text-on-surface-variant/60 text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-1.5">
            <Flame className="size-4 text-secondary" /> Industry Tenure
          </p>
          <p className="text-white text-4xl font-black font-headline-xl">4+ Years</p>
        </div>

        <div className="glass-card rounded-xl flex flex-col gap-3 border-l-4 border-white bg-[#080808]/50 p-6 shadow-md">
          <p className="text-on-surface-variant/60 text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-1.5">
            <CheckCircle className="size-4 text-secondary" /> Solution Delivery
          </p>
          <p className="text-white text-4xl font-black font-headline-xl">10+ Projects</p>
        </div>
      </div>

      {/* Interactive Digital Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            {/* Click backdrop to exit */}
            <div className="absolute inset-0" onClick={() => setShowCertificate(false)} />

            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="relative w-full max-w-2xl bg-gradient-to-br from-[#121212] to-[#050505] rounded-2xl p-6 md:p-10 border-2 border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.15)] z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowCertificate(false)}
                className="absolute top-4 right-4 p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>

              {/* Certificate Inner Border Box (Formal layout) */}
              <div className="border-2 border-white/5 p-6 md:p-8 rounded-lg flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-white/10" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-white/10" />

                <Award className="size-16 text-white mb-6 filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)] animate-pulse" />
                
                <h2 className="font-headline-xl text-lg md:text-xl text-white tracking-[0.2em] uppercase font-bold text-center">
                  Certificate of Achievement
                </h2>
                <p className="text-xs text-on-surface-variant mt-2 tracking-widest uppercase">This is to officially verify that</p>
                
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-4 font-headline-xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                  Rakesh Bhambhani
                </h3>
                
                <p className="text-sm text-on-surface-variant/80 mt-4 max-w-md leading-relaxed">
                  has successfully completed the curriculum and is hereby conferred the degree of
                </p>
                <p className="text-white font-bold text-base md:text-lg mt-2">
                  Bachelor of Engineering in Computer Science
                </p>
                <p className="text-xs text-on-surface-variant mt-1 italic font-medium">
                  from Truba Institute of Engineering and IT
                </p>

                <div className="h-[2px] w-32 bg-white/10 my-6" />

                <div className="flex justify-between items-center w-full max-w-md text-xs text-on-surface-variant">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] uppercase tracking-widest">Graduation Date</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      <Calendar className="size-3" /> June 2019
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] uppercase tracking-widest">Verification Status</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      Verified Secure ✓
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Highlights Modal */}
      <AnimatePresence>
        {activeHighlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            {/* Click backdrop to exit */}
            <div className="absolute inset-0" onClick={() => setActiveHighlight(null)} />

            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="relative w-full max-w-2xl min-h-[300px] flex items-center justify-center bg-gradient-to-br from-[#121212] to-[#050505] rounded-2xl p-8 md:p-12 border-2 border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.15)] z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveHighlight(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                {activeHighlight.highlights.map((point, index) => (
                  <span
                    key={index}
                    className="px-4 py-2.5 rounded-full border border-white/15 bg-white/5 text-white text-base md:text-lg font-semibold"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
