import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { Rocket, ShieldCheck, TestTubeDiagonal, UsersRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Stat {
  /** The headline number counts from `from` to `to`. */
  from: number;
  to: number;
  suffix?: string;
  label: string;
  detail: string;
  /** Optional before/after bars, widths in percent. */
  bars?: { measure: string; before: number; after: number };
}

interface Mission {
  title: string;
  summary: string;
  icon: LucideIcon;
  /** Wide missions span the full row and lay their stats out side by side. */
  wide?: boolean;
  stats: Stat[];
}

const MISSIONS: Mission[] = [
  {
    title: 'Vue 3 migration',
    summary: 'Moved the internal lead management platform from Vue 2 to Vue 3 and Vite, single-handedly.',
    icon: Rocket,
    wide: true,
    stats: [
      {
        from: 1,
        to: 3,
        suffix: 'x',
        label: 'Faster deployments',
        detail: 'From 3 minutes to 1 minute',
        bars: { measure: 'Deploy time', before: 100, after: 100 / 3 },
      },
      {
        from: 1,
        to: 8,
        suffix: 'x',
        label: 'Smaller initial download',
        detail: 'Less to load on the first visit',
        bars: { measure: 'Page size', before: 100, after: 100 / 8 },
      },
      {
        from: 0,
        to: 87,
        suffix: '%',
        label: 'Fewer known vulnerabilities',
        detail: 'Outdated packages replaced or removed',
        bars: { measure: 'Vulnerabilities', before: 100, after: 13 },
      },
    ],
  },
  {
    title: 'Nuxt 4 upgrade',
    summary: 'Took the public-facing app from Nuxt 3 to Nuxt 4 on my own initiative.',
    icon: ShieldCheck,
    stats: [
      {
        from: 0,
        to: 101,
        label: 'Dependabot alerts cleared',
        detail: 'Every open alert resolved',
        bars: { measure: 'Open alerts', before: 100, after: 0 },
      },
    ],
  },
  {
    title: 'Unit testing',
    summary: 'Added tests for 170+ components, and a check that blocks pull requests below 75%.',
    icon: TestTubeDiagonal,
    stats: [
      {
        from: 45,
        to: 75,
        suffix: '%',
        label: 'Test coverage',
        detail: 'Up from 45%',
        bars: { measure: 'Coverage', before: 45, after: 75 },
      },
    ],
  },
  {
    title: 'Team and quality',
    summary: 'Since joining in September 2024: planning before coding, and catching problems before release.',
    icon: UsersRound,
    wide: true,
    stats: [
      {
        from: 0,
        to: 250,
        suffix: '+',
        label: 'Pull requests reviewed',
        detail: 'Left comments or requested changes on 60 of them',
      },
      {
        from: 0,
        to: 13,
        label: 'Technical designs written',
        detail: 'Plus 4 guides on migrations, testing and setup',
      },
      {
        from: 0,
        to: 2,
        label: 'New languages shipped',
        detail: 'Spanish and Italian, with no reported issues',
      },
    ],
  },
];

const COUNT_SECONDS = 1.6;
const STAGGER_SECONDS = 0.15;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function StatItem({ stat, index, isActive }: { stat: Stat; index: number; isActive: boolean }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(stat.from);
  const delay = index * STAGGER_SECONDS;

  useEffect(() => {
    if (!isActive || reduceMotion) return;

    const controls = animate(stat.from, stat.to, {
      duration: COUNT_SECONDS,
      delay,
      ease: EASE_OUT,
      onUpdate: (value) => setCount(Math.round(value)),
    });
    return () => controls.stop();
  }, [isActive, reduceMotion, stat, delay]);

  return (
    <li className="flex flex-col">
      <p className="text-4xl md:text-5xl font-black tracking-tight tabular-nums text-white starlight-glow">
        <span aria-hidden="true">
          {reduceMotion ? stat.to : count}
          {stat.suffix}
        </span>
        <span className="sr-only">
          {stat.to}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-2 text-sm font-semibold leading-snug text-white">{stat.label}</p>
      <p className="mt-1 text-xs leading-relaxed text-on-surface-variant/75">{stat.detail}</p>

      {/* Before / after bars, drawn to scale */}
      {stat.bars && (
        <div className="mt-auto space-y-2 pt-5" aria-hidden="true">
          <p className="text-[10px] font-semibold text-on-surface-variant/70">
            {stat.bars.measure}: before and after
          </p>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full bg-white/25" style={{ width: `${stat.bars.before}%` }} />
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={reduceMotion ? false : { width: `${stat.bars.before}%` }}
              animate={{ width: `${isActive || reduceMotion ? stat.bars.after : stat.bars.before}%` }}
              transition={{ duration: COUNT_SECONDS, delay, ease: EASE_OUT }}
            />
          </div>
        </div>
      )}
    </li>
  );
}

function MissionPanel({ mission }: { mission: Mission }) {
  const panelRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  // Each panel starts on its own, so the lower ones are not finished before they are seen.
  const isInView = useInView(panelRef, { once: true, amount: 0.3 });
  const Icon = mission.icon;

  return (
    <motion.section
      ref={panelRef}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isInView || reduceMotion ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6 }}
      className={`glass-card flex flex-col rounded-xl p-5 md:p-7 transition-colors duration-300 hover:border-white/25 ${
        mission.wide ? 'md:col-span-2' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-secondary ring-1 ring-white/5">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-bold leading-tight text-white">{mission.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-on-surface-variant/85">{mission.summary}</p>
        </div>
      </div>

      <ul
        className={`mt-6 grid flex-1 gap-8 border-t border-white/10 pt-6 ${mission.wide ? 'sm:grid-cols-3 sm:gap-6 md:gap-10' : ''}`}
      >
        {mission.stats.map((stat, index) => (
          <StatItem key={stat.label} stat={stat} index={index} isActive={isInView} />
        ))}
      </ul>
    </motion.section>
  );
}

export default function MissionStats() {
  return (
    <div className="z-10 mt-20 w-full max-w-[960px]">
      <div className="mb-8 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Mission Stats</h2>
        <p className="mt-2 text-sm text-on-surface-variant/80">What I have delivered at Truecaller.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {MISSIONS.map((mission) => (
          <MissionPanel key={mission.title} mission={mission} />
        ))}
      </div>
    </div>
  );
}
