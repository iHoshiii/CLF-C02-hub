import { useRef, useState } from 'react';
import { LessonVideoPlayer } from '../../../common/LessonVideoPlayer';

interface PillarVideoChapter {
  id: string;
  label: string;
  tagline: string;
  start: number;
  end: number;
  timeLabel: string;
  color: string;
}

const CHAPTERS: PillarVideoChapter[] = [
  { id: 'opex', label: 'Operational Excellence', tagline: 'Run and improve continuously', start: 15, end: 28, timeLabel: '0:15', color: '#de3a5b' },
  { id: 'sec', label: 'Security', tagline: 'Protect every layer', start: 28, end: 40, timeLabel: '0:28', color: '#d645b0' },
  { id: 'rel', label: 'Reliability', tagline: 'Recover and scale automatically', start: 40, end: 52, timeLabel: '0:40', color: '#a354d8' },
  { id: 'perf', label: 'Performance Efficiency', tagline: 'Right resources, right time', start: 52, end: 63, timeLabel: '0:52', color: '#6c62db' },
  { id: 'cost', label: 'Cost Optimization', tagline: 'Eliminate wasted spend', start: 63, end: 76, timeLabel: '1:03', color: '#5c8be0' },
  { id: 'sust', label: 'Sustainability', tagline: 'Minimize cloud footprint', start: 76, end: 88, timeLabel: '1:16', color: '#67d1e6' },
];

// Lesson 2 walkthrough video synced with clickable timestamps for all six Well-Architected pillars.
export function WellArchitectedVideoBlock() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [started, setStarted] = useState(false);

  const activeId = CHAPTERS.find((c) => currentTime >= c.start && currentTime < c.end)?.id ?? null;

  const startFrom = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.currentTime = seconds;
    void video.play();
  };

  return (
    <div className="mb-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-[#16191f]">Video Walkthrough</h2>
        <span className="text-xs text-[#545b64]">Click any pillar chapter to jump straight there</span>
      </div>

      <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LessonVideoPlayer
            videoRef={videoRef}
            src="/vids_ads/aws_well_architected_framework.mp4"
            durationLabel="1:45"
            ariaLabel="Play AWS Well-Architected Framework walkthrough video"
            started={started}
            onStart={() => startFrom(0)}
            onPlay={() => setStarted(true)}
            onEnded={() => setStarted(false)}
            onTimeUpdate={setCurrentTime}
          />
        </div>

        <div className="flex flex-col justify-between gap-1.5 lg:col-span-5">
          {CHAPTERS.map((chapter) => {
            const active = activeId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => startFrom(chapter.start)}
                style={active ? { borderColor: chapter.color } : undefined}
                className={`flex flex-1 items-center justify-between gap-3 rounded-[6px] border bg-white px-3.5 py-2 text-left transition-all duration-200 hover:border-[#879596] ${
                  active ? 'shadow-sm' : 'border-[#d5dbdb]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span style={{ backgroundColor: chapter.color }} className="h-2.5 w-2.5 shrink-0 rounded-full" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#16191f]">{chapter.label}</p>
                    <p className="truncate text-[11px] text-[#545b64]">{chapter.tagline}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#545b64]">
                  {chapter.timeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
