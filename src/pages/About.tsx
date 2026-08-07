import { motion } from 'motion/react';
import { DraftingCompass, Rocket, Star, UsersRound, Compass } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Page } from '../types';

interface AboutProps {
  setCurrentPage: (page: Page) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const focusCards: {
    title: string;
    icon: LucideIcon;
    bullets: string[];
    className: string;
    floatDelay: number;
  }[] = [
    {
      title: 'Ownership',
      icon: Star,
      bullets: ['Led BizIM frontend', 'Primary FE POC'],
      className: 'lg:left-[6%] lg:top-[4%] lg:w-[35%] lg:min-h-[250px]',
      floatDelay: 0,
    },
    {
      title: 'Architecture',
      icon: DraftingCompass,
      bullets: ['Scalable frontend architecture', 'Maintainable modular systems'],
      className: 'lg:right-0 lg:top-[8%] lg:w-[49%] lg:min-h-[190px]',
      floatDelay: 0.4,
    },
    {
      title: 'Collaboration',
      icon: UsersRound,
      bullets: ['Technical Requirements (TRDs)', 'Code Reviews & Mentorship', 'Cross-team Planning'],
      className: 'lg:left-[6%] lg:bottom-[4%] lg:w-[49%] lg:min-h-[270px]',
      floatDelay: 0.8,
    },
    {
      title: 'Migration',
      icon: Rocket,
      bullets: ['Nuxt 2 to Nuxt 3 upgrade path', 'Centralized testing environment'],
      className: 'lg:right-0 lg:bottom-[4%] lg:w-[35%] lg:min-h-[210px]',
      floatDelay: 1.2,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center py-28 md:py-32"
    >
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="lg:col-span-5 space-y-7"
        >
          <div className="space-y-5">
            <h2 className="font-headline-xl text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight starlight-glow">
              Hi, I am Rakesh{' '}
              <motion.span
                initial={{ rotate: 0 }}
                whileInView={{ rotate: [0, 22, 0] }}
                whileHover={{ rotate: [0, 22, 0] }}
                transition={{ delay: 0.3, duration: 0.7, ease: 'easeInOut' }}
                className="inline-block origin-bottom"
              >
                👋
              </motion.span>
            </h2>
          </div>

          <div className="max-w-xl space-y-6 text-on-surface-variant/90 font-body-lg text-base md:text-[17px] md:leading-[1.65] font-normal">
            <p>
              I build scalable frontend applications that combine exceptional user experience with clean, maintainable architecture. I enjoy transforming complex business requirements into intuitive, reliable products that are built to evolve.
            </p>
            <p>
              Beyond writing code, I take ownership of features end-to-end, collaborate closely with cross-functional teams, and continuously improve engineering practices to deliver meaningful business impact.
            </p>
          </div>

          {/* Location Footer */}
          <div className="pt-4">
            <div className="flex items-center gap-3 text-white/60">
              <Compass className="size-5 text-secondary animate-spin [animation-duration:15s]" />
              <span className="font-label-md text-xs tracking-widest uppercase font-semibold">
                Based in Bangalore, India
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="lg:col-span-7 relative grid gap-5 md:grid-cols-2 lg:block lg:h-[680px] w-full"
        >
          {focusCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                className={`obsidian-card group relative lg:absolute rounded-2xl px-6 py-7 md:px-8 md:py-8 overflow-hidden ${card.className}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  opacity: { delay: 0.45 + index * 0.12, duration: 0.55 },
                  y: { delay: card.floatDelay, duration: 5.5 + index * 0.45, ease: 'easeInOut', repeat: Infinity },
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative z-10 flex h-full flex-col justify-center">
                  <div className="mb-7 flex size-11 items-center justify-center rounded-xl bg-white/10 text-secondary ring-1 ring-white/5">
                    <Icon className="size-5" strokeWidth={2.2} />
                  </div>
                  <h3 className="font-headline-lg text-2xl md:text-[28px] font-bold leading-tight text-white">
                    {card.title}
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm font-semibold leading-snug tracking-[0.01em] text-on-surface-variant/90">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
                        <span className="min-w-0 break-words">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </motion.section>
  );
}
