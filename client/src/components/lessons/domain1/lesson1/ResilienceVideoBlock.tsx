import { useRef, useState } from 'react';
import { LessonVideoPlayer } from '../../../common/LessonVideoPlayer';

interface ResilienceChapter {
  id: string;
  label: string;
  time: number;
  timeLabel: string;
  color: string;
  goal: string;
  summary: string;
}

const CHAPTERS: ResilienceChapter[] = [
  {
    id: 'ha',
    label: 'High Availability (HA)',
    time: 16,
    timeLabel: '0:16',
    color: '#ec7211',
    goal: 'Minimize downtime',
    summary: 'Recovers fast using a backup server (brief switchover pause, Multi-AZ and Auto Scaling).',
  },
  {
    id: 'ft',
    label: 'Fault Tolerance',
    time: 36,
    timeLabel: '0:36',
    color: '#1d8102',
    goal: 'Zero downtime',
    summary: 'Strictest form of availability where redundant parts take over instantly at higher cost.',
  },
  {
    id: 'dr',
    label: 'Disaster Recovery (DR)',
    time: 56,
    timeLabel: '0:56',
    color: '#0073bb',
    goal: 'Survive worst-case outages',
    summary: 'Broadest safety net to restore operations and data across Regions (focused on RTO and RPO).',
  },
];

// Split 16:9 resilience explainer video synced with three clickable chapter summary cards.
export function ResilienceVideoBlock() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [started, setStarted] = useState(false);

  const activeChapterId =
    currentTime >= 56 && currentTime < 79
      ? 'dr'
      : currentTime >= 36 && currentTime < 56
        ? 'ft'
        : currentTime >= 16 && currentTime < 36
          ? 'ha'
          : null;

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
        <h2 className="text-base font-bold text-[#16191f]">HA, Fault Tolerance &amp; Disaster Recovery</h2>
        <span className="text-xs text-[#545b64]">Click any card to jump to that part of the video</span>
      </div>

      <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LessonVideoPlayer
            videoRef={videoRef}
            src="/vids_ads/aws_resilience.mp4"
            durationLabel="1:34"
            ariaLabel="Play resilience explainer video"
            started={started}
            onStart={() => startFrom(0)}
            onPlay={() => setStarted(true)}
            onEnded={() => setStarted(false)}
            onTimeUpdate={setCurrentTime}
          />
        </div>

        <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
          {CHAPTERS.map((chapter) => {
            const active = activeChapterId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => startFrom(chapter.time)}
                style={active ? { borderColor: chapter.color } : undefined}
                className={`group flex flex-1 flex-col justify-center overflow-hidden rounded-[6px] border bg-white text-left transition-all duration-200 hover:border-[#879596] ${
                  active ? 'shadow-sm' : 'border-[#d5dbdb]'
                }`}
              >
                <div style={{ backgroundColor: chapter.color }} className="h-[3px] w-full" />
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#16191f]">{chapter.label}</span>
                    <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#545b64]">
                      {chapter.timeLabel}
                    </span>
                  </div>
                  <p style={{ color: chapter.color }} className="mt-0.5 text-[11px] font-bold">
                    {chapter.goal}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#414d5c]">{chapter.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
