import { useEffect, useRef, useState, type RefObject } from 'react';

interface LessonVideoPlayerProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  src: string;
  durationLabel: string;
  ariaLabel: string;
  started: boolean;
  onStart: () => void;
  onPlay: () => void;
  onEnded: () => void;
  onTimeUpdate: (seconds: number) => void;
}

let activePlayingVideo: HTMLVideoElement | null = null;

// Reusable 16:9 lesson video frame that pauses when scrolled away and allows only one active video.
export function LessonVideoPlayer({
  videoRef,
  src,
  durationLabel,
  ariaLabel,
  started,
  onStart,
  onPlay,
  onEnded,
  onTimeUpdate,
}: LessonVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [frameReady, setFrameReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!entry.isIntersecting && video && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (activePlayingVideo === videoRef.current) {
        activePlayingVideo = null;
      }
    };
  }, [videoRef]);

  const handlePlay = () => {
    const current = videoRef.current;
    if (activePlayingVideo && activePlayingVideo !== current) {
      activePlayingVideo.pause();
    }
    activePlayingVideo = current;
    onPlay();
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-[#0d1117]">
      {!frameReady && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#161e2d]"
        >
          <div className="h-14 w-14 animate-pulse rounded-full bg-white/10" />
          <div className="mt-3 h-3 w-36 animate-pulse rounded bg-white/10" />
        </div>
      )}

      <video
        ref={videoRef}
        controls={started}
        preload="metadata"
        onLoadedData={() => setFrameReady(true)}
        onCanPlay={() => setFrameReady(true)}
        onPlay={handlePlay}
        onEnded={onEnded}
        onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
        className="aspect-video h-full w-full object-contain"
      >
        <source src={`${src}#t=1.5`} type="video/mp4" />
      </video>

      {frameReady && !started && (
        <button
          type="button"
          onClick={onStart}
          aria-label={ariaLabel}
          className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#0d1117]/40 transition-colors duration-200 hover:bg-[#0d1117]/25"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-[#232f3e]/90 pl-1 text-white shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:border-[#ff9900] group-hover:bg-[#ec7211]">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="mt-3 rounded-[4px] bg-[#0d1117]/75 px-3 py-1 text-xs font-semibold text-white">
            Play walkthrough ({durationLabel})
          </span>
        </button>
      )}
    </div>
  );
}
