import { useRef, useState } from 'react';
import { LessonVideoPlayer } from '../../../common/LessonVideoPlayer';

interface StorageVideoChapter {
  id: string;
  label: string;
  tagline: string;
  start: number;
  end: number;
  timeLabel: string;
  color: string;
}

const CHAPTERS: StorageVideoChapter[] = [
  { id: 'snowball', label: 'AWS Snowball', tagline: 'Offline physical transfer', start: 19, end: 42, timeLabel: '0:19', color: '#ec7211' },
  { id: 'sct-dms', label: 'AWS SCT & DMS', tagline: 'Convert schema, then move data', start: 42, end: 64, timeLabel: '0:42', color: '#005276' },
  { id: 'hub', label: 'AWS Migration Hub', tagline: 'Central tracking dashboard', start: 64, end: 76, timeLabel: '1:04', color: '#232f3e' },
  { id: 'rds-aurora', label: 'Amazon RDS & Aurora', tagline: 'Managed SQL vs high-speed SQL', start: 76, end: 115, timeLabel: '1:16', color: '#0073bb' },
  { id: 'dynamodb', label: 'Amazon DynamoDB', tagline: 'Serverless schemaless NoSQL', start: 115, end: 133, timeLabel: '1:55', color: '#ec7211' },
  { id: 'storage', label: 'S3, EBS, EFS & Backup', tagline: 'Object, block, file, and backups', start: 133, end: 175, timeLabel: '2:13', color: '#1d8102' },
];

// Lesson 3 Migration Tools, Databases, and Storage walkthrough video with synced chapters.
export function MigrationStorageVideoBlock() {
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
        <h2 className="text-base font-bold text-[#16191f]">Migration Tools, Databases &amp; Storage Walkthrough</h2>
        <span className="text-xs text-[#545b64]">Click any chapter to jump straight to that topic</span>
      </div>

      <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LessonVideoPlayer
            videoRef={videoRef}
            src="/vids_ads/aws_migration_databases_storage.mp4"
            durationLabel="3:15"
            ariaLabel="Play AWS Migration, Databases, and Storage walkthrough video"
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
