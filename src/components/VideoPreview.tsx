import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';

interface VideoPreviewProps {
  src: string;
  poster: string;
  label: string;
}

/** Silent looping clip that plays only while it is on screen, and downloads only then. */
export default function VideoPreview({ src, poster, label }: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(videoRef, { amount: 0.4 });
  // null until the visitor presses the button; their choice then wins over the default.
  const [choice, setChoice] = useState<'play' | 'pause' | null>(null);
  const shouldPlay = choice ? choice === 'play' : !reduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlay && isInView) {
      // Browsers may refuse to autoplay, for example in low power mode. Offer the button instead.
      video.play().catch((error: DOMException) => {
        if (error.name === 'NotAllowedError') setChoice('pause');
      });
    } else {
      video.pause();
    }
  }, [shouldPlay, isInView]);

  return (
    <div className="relative h-full w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        width={600}
        height={852}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-contain"
      />
      <button
        type="button"
        onClick={() => setChoice(shouldPlay ? 'pause' : 'play')}
        aria-label={shouldPlay ? 'Pause preview' : 'Play preview'}
        className="absolute bottom-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
      >
        {shouldPlay ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  );
}
