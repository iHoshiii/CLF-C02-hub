import { useRef, useState } from 'react';
import { LessonVideoPlayer } from '../../../common/LessonVideoPlayer';

interface EconomicsVideoChapter {
  id: string;
  label: string;
  tagline: string;
  start: number;
  end: number;
  timeLabel: string;
  color: string;
}

const CHAPTERS: EconomicsVideoChapter[] = [
  { id: 'tco', label: 'Total Cost of Ownership', tagline: 'Four on-prem costs vs one AWS bill', start: 19, end: 54, timeLabel: '0:19', color: '#ec7211' },
  { id: 'capex-opex', label: 'CapEx vs. OpEx', tagline: 'Fixed upfront spend vs pay-as-you-go', start: 54, end: 86, timeLabel: '0:54', color: '#0073bb' },
  { id: 'scale', label: 'Economies of Scale', tagline: 'Bulk AWS discounts lower prices', start: 86, end: 103, timeLabel: '1:26', color: '#1d8102' },
  { id: 'rightsizing', label: 'Rightsizing', tagline: 'Match server size to real demand', start: 103, end: 117, timeLabel: '1:43', color: '#005276' },
  { id: 'licensing', label: 'License Included vs. BYOL', tagline: 'Built-in AWS rate or reuse licenses', start: 117, end: 137, timeLabel: '1:57', color: '#232f3e' },
  { id: 'automation', label: 'Automation & Managed', tagline: 'Cut manual work and IT labor costs', start: 137, end: 155, timeLabel: '2:17', color: '#1d8102' },
];

// Lesson 4 Cloud Economics walkthrough video with synced chapter navigation.
export function CloudEconomicsVideoBlock() {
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
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-[#16191f]">Cloud Economics &amp; TCO Walkthrough</h2>
        <span className="text-xs text-[#545b64]">Click any chapter to jump straight to that topic</span>
      </div>

      <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LessonVideoPlayer
            videoRef={videoRef}
            src="/vids_ads/aws_cloud_economics_tco.mp4"
            durationLabel="2:56"
            ariaLabel="Play AWS Cloud Economics and TCO walkthrough video"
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
