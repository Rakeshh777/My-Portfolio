import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Award, School, X, Star, Calendar, CheckCircle, Flame } from 'lucide-react';

type HighlightGroup = {
  role: string;
  company: string;
  period: string;
  highlights: { title: string; detail: string }[];
};

const HIGHLIGHTS: Record<'truecaller' | 'castAndCrew', HighlightGroup> = {
  truecaller: {
    role: 'Software Engineer (Web)',
    company: 'Truecaller',
    period: '09/2024 - Present',
    highlights: [
      {
        title: 'Product ownership',
        detail: 'Frontend owner of the business messaging product, from requirements and technical design to launch and production support.',
      },
      {
        title: 'Platform modernization',
        detail: 'Single-handedly migrated the internal lead management platform from Vue 2 to Vue 3 and Vite: deployments 3x faster, initial download 8x smaller, known vulnerabilities down 87%.',
      },
      {
        title: 'Testing and CI/CD',
        detail: 'Raised test coverage from 45% to 75% and built a GitHub Actions workflow that tests every pull request and blocks code below 75%.',
      },
      {
        title: 'Framework upgrades and security',
        detail: 'Upgraded the public-facing app from Nuxt 3 to Nuxt 4, clearing 101 security alerts. Earlier, a key contributor to its Nuxt 2 to Nuxt 3 migration.',
      },
      {
        title: 'AI-assisted development',
        detail: "Set up the team's shared AI coding agent guidelines and reusable skills, and integrated the Vuetify and Nuxt MCP servers.",
      },
      {
        title: 'Cross-team collaboration',
        detail: 'Partnered with backend, Android, data, design and product teams, and served as primary technical contact for the Salesforce lead integration.',
      },
    ],
  },
  castAndCrew: {
    role: 'Software Engineer (Full Stack)',
    company: 'Cast & Crew',
    period: '08/2022 - 08/2024',
    highlights: [
      {
        title: 'Full stack features',
        detail: 'Built responsive features with React, Vue and Node.js, including custom Filters and Download Folders, and the API endpoints behind them.',
      },
      {
        title: 'Data and APIs',
        detail: 'Implemented GraphQL queries with Apollo Client and complex MySQL queries for core features and analytical reports.',
      },
      {
        title: 'Authentication',
        detail: 'Integrated Okta APIs for secure user validation and cross-platform authentication.',
      },
      {
        title: 'Performance and production support',
        detail: 'Resolved critical production issues, managed dependency upgrades, and optimized performance to reduce lag.',
      },
    ],
  },
};

const COURSES = [
  'AWS Cloud Technical Essentials (AWS)',
  'Developing on AWS (AWS)',
  'DSA Masterclass (Udemy)',
  'The Complete JavaScript Course (Udemy)',
  'ReactJS - The Complete Guide (Udemy)',
];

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
          Where I have worked, what I owned, and what changed because of it.
        </p>
      </div>

      {/* Interactive Path Container */}
      <div className="relative w-full max-w-[1000px] min-h-[900px] md:min-h-[1320px] flex flex-col justify-between">
        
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
                  <Star className="size-3 fill-white" /> 09/2024 - Present
                </span>
              </div>
              <h3 className="text-white text-xl font-bold font-headline-lg-mobile mt-1">Software Engineer (Web)</h3>
              <p className="text-secondary text-sm font-semibold">Truecaller</p>
              <p className="text-on-surface-variant/70 text-xs flex items-center gap-1.5 font-medium">
                <MapPin className="size-3.5 text-secondary" /> Bangalore, India (Onsite)
              </p>
              <div className="h-px bg-white/5 my-1" />
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Frontend owner of the business messaging product. Modernized its internal platform to Vue 3 and Vite, with 3x faster deployments and an 8x smaller initial download.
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
                  08/2022 - 08/2024
                </span>
              </div>
              <h3 className="text-white text-xl font-bold font-headline-lg-mobile mt-1">Software Engineer (Full Stack)</h3>
              <p className="text-secondary text-sm font-semibold">Cast &amp; Crew</p>
              <p className="text-on-surface-variant/70 text-xs flex items-center gap-1.5 font-medium">
                <MapPin className="size-3.5 text-secondary" /> Hyderabad, India (Onsite)
              </p>
              <div className="h-px bg-white/5 my-1" />
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Built full stack features with React, Vue and Node.js, from responsive interfaces to the GraphQL and MySQL queries behind them.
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
              <div className="h-px bg-white/5 my-1" />
              <div>
                <p className="text-white text-xs font-semibold">Courses</p>
                <ul className="mt-2 space-y-1 text-on-surface-variant text-xs leading-relaxed">
                  {COURSES.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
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
            <CheckCircle className="size-4 text-secondary" /> Test Coverage Raised
          </p>
          <p className="text-white text-4xl font-black font-headline-xl">45% → 75%</p>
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

      {/* Highlights Modal: rendered on body so it stacks above the fixed header */}
      {createPortal(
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
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-gradient-to-br from-[#121212] to-[#050505] rounded-2xl p-6 md:p-10 border-2 border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.15)] z-10"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveHighlight(null)}
                  className="absolute top-4 right-4 p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
                >
                  <X className="size-5" />
                </button>

                <div className="w-full">
                  <h2 className="pr-10 text-xl md:text-2xl font-bold text-white">{activeHighlight.role}</h2>
                  <p className="mt-1 text-sm font-semibold text-secondary">
                    {activeHighlight.company} · {activeHighlight.period}
                  </p>
                  <ul className="mt-6 space-y-5">
                    {activeHighlight.highlights.map((item) => (
                      <li key={item.title} className="border-l-2 border-white/15 pl-4">
                        <p className="text-sm md:text-base font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.section>
  );
}
