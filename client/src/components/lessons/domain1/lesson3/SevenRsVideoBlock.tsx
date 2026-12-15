import { useRef, useState } from 'react';
import { LessonVideoPlayer } from '../../../common/LessonVideoPlayer';

interface SevenRVideoChapter {
  id: string;
  label: string;
  tagline: string;
  start: number;
  end: number;
  timeLabel: string;
  color: string;
}

const CHAPTERS: SevenRVideoChapter[] = [
  { id: 'retire', label: 'Retire', tagline: 'Turn off unused apps', start: 21, end: 39, timeLabel: '0:21', color: '#d13212' },
  { id: 'retain', label: 'Retain', tagline: 'Keep on-premises for now', start: 39, end: 57, timeLabel: '0:39', color: '#545b64' },
  { id: 'rehost', label: 'Rehost', tagline: 'Lift and shift as-is', start: 57, end: 78, timeLabel: '0:57', color: '#0073bb' },
  { id: 'relocate', label: 'Relocate', tagline: 'Hypervisor-level move', start: 78, end: 104, timeLabel: '1:18', color: '#005276' },
  { id: 'repurchase', label: 'Repurchase', tagline: 'Drop and shop to SaaS', start: 104, end: 124, timeLabel: '1:44', color: '#ec7211' },
  { id: 'replatform', label: 'Replatform', tagline: 'Lift, tinker, and shift', start: 124, end: 145, timeLabel: '2:04', color: '#6c62db' },
  { id: 'refactor', label: 'Refactor', tagline: 'Re-architect cloud-native', start: 145, end: 171, timeLabel: '2:25', color: '#1d8102' },
];

// Lesson 3 7Rs walkthrough video synced with clickable timestamps for all seven migration strategies.
export function SevenRsVideoBlock() {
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
        <h2 className="text-base font-bold text-[#16191f]">7Rs of Cloud Migration Walkthrough</h2>
        <span className="text-xs text-[#545b64]">Click any strategy to jump straight to that chapter</span>
      </div>

      <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LessonVideoPlayer
            videoRef={videoRef}
            src="/vids_ads/aws_7rs_cloud_migration.mp4"
            durationLabel="3:08"
            ariaLabel="Play 7Rs of Cloud Migration walkthrough video"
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
                className={`flex flex-1 items-center justify-between gap-3 rounded-[6px] border bg-white px-3.5 py-1.5 text-left transition-all duration-200 hover:border-[#879596] ${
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
