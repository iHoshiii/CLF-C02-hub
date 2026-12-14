import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PARAGRAPHS,
  EXAM_DAY_NOTES,
  EXAM_FACTS,
  OFFICIAL_RESOURCES,
} from '../../data/clfC02Overview';
import type { OverviewTab, PublicSection } from '../../types/aws';

interface OverviewAboutTabProps {
  onSelectOverviewTab: (tab: OverviewTab) => void;
  onSelectSection: (section: PublicSection) => void;
}

// Calm AWS container layout for CLF-C02 overview, specs, and official resources.
export function OverviewAboutTab({ onSelectOverviewTab, onSelectSection }: OverviewAboutTabProps) {
  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-12 2xl:gap-5">
      <div className="aws-card flex min-h-0 flex-col overflow-hidden lg:col-span-7">
        <div className="aws-card-header shrink-0 px-6 py-4 2xl:px-7">
          <h1 className="text-xl font-bold tracking-tight text-[#16191f] 2xl:text-2xl">
            AWS Certified Cloud Practitioner (CLF-C02)
          </h1>
          <p className="mt-0.5 text-xs text-[#545b64] 2xl:text-sm">
            Foundational certification guide, scope, and exam format
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-hidden px-6 py-5 2xl:px-7 2xl:py-6">
          <div className="space-y-3.5 2xl:space-y-4">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-sm leading-relaxed text-[#16191f] 2xl:text-[15px]'
                    : 'text-[13px] leading-relaxed text-[#545b64] 2xl:text-sm'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid shrink-0 border-t border-[#eaeded] pt-4 sm:grid-cols-2 sm:divide-x sm:divide-[#eaeded]">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div key={item.title} className={idx === 0 ? 'pb-3 sm:pb-0 sm:pr-5' : 'pt-3 sm:pt-0 sm:pl-5'}>
                <p className="text-xs font-bold text-[#16191f] 2xl:text-sm">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#545b64]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="aws-card-footer flex shrink-0 flex-wrap items-center gap-3 px-6 py-3.5 2xl:px-7 2xl:py-4">
          <button
            type="button"
            onClick={() => onSelectOverviewTab('domains')}
            className="aws-btn-primary px-5 py-1.5 text-xs 2xl:text-sm"
          >
            Inspect exam domains
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('track')}
            className="aws-btn-normal px-5 py-1.5 text-xs 2xl:text-sm"
          >
            Open study track
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-3 lg:col-span-5 2xl:gap-4">
        <div className="aws-card shrink-0 overflow-hidden">
          <div className="aws-card-header px-5 py-3">
            <h2 className="text-sm font-bold text-[#16191f]">Exam details</h2>
          </div>
          <dl className="aws-stagger grid grid-cols-3 px-5 py-3">
            {EXAM_FACTS.map((fact) => (
              <div key={fact.label} className="py-1 pr-2 2xl:py-1.5">
                <dt className="text-[11px] font-semibold text-[#545b64] 2xl:text-xs">{fact.label}</dt>
                <dd className="mt-0.5 text-xs font-bold text-[#16191f] 2xl:text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="aws-alert-info shrink-0 px-5 py-3.5">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#232f3e] text-[10px] font-bold text-white">
              i
            </span>
            <div>
              <p className="text-xs font-bold text-[#16191f] 2xl:text-sm">ESL +30 minutes accommodation</p>
              <p className="mt-1 text-xs leading-snug text-[#545b64] 2xl:text-sm 2xl:leading-relaxed">
                Non-native English speakers taking CLF-C02 in English can request <strong>+30 extra minutes</strong>{' '}
                (120 minutes total) in their AWS Certification account before scheduling the exam.
              </p>
            </div>
          </div>
        </div>

        <div className="aws-card flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="aws-card-header shrink-0 px-5 py-3">
            <h2 className="text-sm font-bold text-[#16191f]">Delivery &amp; official resources</h2>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 px-5 py-3">
            <ul className="list-disc space-y-1.5 pl-4 text-xs leading-snug text-[#545b64]">
              {EXAM_DAY_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[#eaeded] pt-2.5 text-xs">
              {OFFICIAL_RESOURCES.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="truncate font-semibold text-[#0073bb] hover:text-[#005276] hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
