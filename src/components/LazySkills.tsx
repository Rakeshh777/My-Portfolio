import { lazy, Suspense, useRef } from 'react';
import { useInView } from 'motion/react';

const Skills = lazy(() => import('../pages/Skills'));

/** Three.js is most of the site's JavaScript, so fetch it only as the visitor nears the section. */
export default function LazySkills() {
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const isNear = useInView(placeholderRef, { once: true, margin: '1000px 0px' });

  return (
    <div ref={placeholderRef} className="min-h-screen">
      {isNear && (
        <Suspense fallback={null}>
          <Skills />
        </Suspense>
      )}
    </div>
  );
}
