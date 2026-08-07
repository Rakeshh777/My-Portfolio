import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';

interface ProjectItem {
  name: string;
  description: string;
  techStack: string[];
  githubLink: string;
  imageSrc: string;
}

const projects: ProjectItem[] = [
  {
    name: 'Ride Mate',
    description: 'Developed a real-time trip planning and voting platform for motorcycle riders',
    techStack: ['React 19', 'Express', 'Firebase', 'Google GenAI'],
    githubLink: 'https://github.com/Rakeshh777/ride-mate',
    imageSrc: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Meetings checkin app ',
    description: 'Developed an automated meeting room check-in platform, integrated calendar APIs to track room bookings and automatically release unoccupied spaces if users failed to check in within a designated time window.',
    techStack: ['Vue 3', 'Pinia'],
    githubLink: 'https://github.com/Rakeshh777/meetings-checkin-app',
    imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Offline shooting game',
    description: 'Developed an offline shooting game like galactica which starts when the user is offline and the internet is not available.',
    techStack: ['Vue 3', 'Phaser', 'Vite'],
    githubLink: 'https://github.com/Rakeshh777/offline-shooting-game',
    imageSrc: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function Projects() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen w-full overflow-hidden py-28 md:py-32"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-headline-xl text-3xl font-extrabold leading-tight tracking-tight text-white starlight-glow md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-on-surface-variant/85 md:text-base">
            A visual archive of product surfaces, architecture experiments, and polished frontend systems.
          </p>
        </motion.div>

        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {projects.map((project, index) => {
            const alignLeft = index !== 1;

            return (
              <motion.article
                key={project.name}
                initial={{
                  opacity: 0,
                  x: alignLeft ? 180 : -180,
                  y: -130,
                  rotate: alignLeft ? 7 : -7,
                  filter: 'blur(12px)',
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                  filter: 'blur(0px)',
                }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  type: 'spring',
                  stiffness: 80,
                  damping: 18,
                  mass: 0.9,
                  delay: index * 0.12,
                }}
                className={`relative w-full md:max-w-[520px] ${alignLeft ? 'self-start' : 'self-end'}`}
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ repeat: Infinity, duration: 5.5 + index * 0.7, ease: 'easeInOut' }}
                  className="group relative overflow-hidden rounded-lg border border-white/10 bg-[#080808]/70 p-5 backdrop-blur-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]"
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/[0.04] blur-3xl transition-opacity duration-500 group-hover:opacity-80" />

                  <div className="relative h-48 overflow-hidden rounded-md border border-white/[0.06] bg-[#050505]">
                    <img
                      src={project.imageSrc}
                      alt={project.name}
                      className="h-full w-full object-cover opacity-75 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-95 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="rounded bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white/80 backdrop-blur-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h3 className="font-headline-lg text-2xl font-extrabold uppercase leading-tight tracking-tight text-white md:text-3xl">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-on-surface-variant/85">
                      {project.description}
                    </p>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-white transition-colors hover:text-secondary"
                    >
                      <Github className="size-4" />
                      View Source
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}