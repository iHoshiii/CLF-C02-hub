import type { MigrationStrategy } from '../../../../data/domain1/sevenRsData';

interface SevenRsStageVisualProps {
  strategy: MigrationStrategy;
}

// Animated On-Premises to AWS Cloud visual illustrating what happens to the app for each 7R strategy.
export function SevenRsStageVisual({ strategy }: SevenRsStageVisualProps) {
  const { id, color } = strategy;
  const movesToAws = id !== 'retire' && id !== 'retain';

  return (
    <div
      key={id}
      className="mt-4 grid items-center gap-3 rounded-[6px] border border-[#eaeded] bg-[#fafafa] p-4 md:grid-cols-11"
    >
      <div className="flex h-36 flex-col items-center justify-center rounded-[6px] border border-[#d5dbdb] bg-white p-3 md:col-span-4">
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#545b64]">On-Premises</span>

        {id === 'retire' && (
          <div className="aws-panel-enter mt-2.5 flex flex-col items-center rounded-[6px] border border-dashed border-[#aab7b8] bg-[#f2f3f3] px-4 py-2.5 text-center">
            <span className="text-xs font-bold text-[#545b64] line-through">Old Unused App</span>
            <span className="mt-0.5 text-[10px] font-semibold text-[#d13212]">Powered Off</span>
          </div>
        )}

        {id === 'retain' && (
          <div className="aws-panel-enter mt-2.5 flex flex-col items-center rounded-[6px] border border-[#232f3e] bg-[#232f3e] px-4 py-2.5 text-center text-white">
            <span className="text-xs font-bold">Legacy App</span>
            <span className="mt-0.5 text-[10px] text-[#d5dbdb]">Stays local for now</span>
          </div>
        )}

        {movesToAws && (
          <div className="mt-2.5 flex flex-col items-center rounded-[6px] border border-dashed border-[#aab7b8] bg-[#fafafa] px-4 py-2.5 text-center opacity-55">
            <span className="text-xs font-bold text-[#545b64]">
              {id === 'relocate' ? 'VMware / K8s Host' : id === 'refactor' ? 'Legacy Monolith' : 'On-Prem App'}
            </span>
            <span className="mt-0.5 text-[10px] text-[#545b64]">
              {id === 'repurchase' ? 'Replaced' : 'Moving to AWS'}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center justify-center md:col-span-3">
        <div
          style={{ color }}
          className="rounded-[4px] border border-[#d5dbdb] bg-white px-2.5 py-1 text-center text-[11px] font-bold"
        >
          {strategy.nickname}
        </div>
        <div className="mt-1.5 text-base font-bold" style={{ color }}>
          {movesToAws ? '━━▶' : id === 'retire' ? '✕' : '↺'}
        </div>
      </div>

      <div className="flex h-36 flex-col items-center justify-center rounded-[6px] border border-[#d5dbdb] bg-white p-3 md:col-span-4">
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#005276]">AWS Cloud</span>

        {!movesToAws && (
          <span className="mt-3 text-xs font-semibold text-[#879596]">Nothing migrated to AWS</span>
        )}

        {id === 'rehost' && (
          <div className="aws-card-pop mt-2.5 flex flex-col items-center rounded-[6px] border border-[#0073bb] bg-[#232f3e] px-4 py-2.5 text-center text-white">
            <span className="text-xs font-bold">Same App on EC2</span>
            <span className="mt-0.5 text-[10px] text-[#d5dbdb]">Zero code changes</span>
          </div>
        )}

        {id === 'relocate' && (
          <div className="aws-card-pop mt-2.5 flex flex-col items-center rounded-[6px] border border-[#005276] bg-[#232f3e] px-4 py-2.5 text-center text-white">
            <span className="text-xs font-bold">VMware / K8s on AWS</span>
            <span className="mt-0.5 text-[10px] text-[#d5dbdb]">Moved as whole cluster</span>
          </div>
        )}

        {id === 'repurchase' && (
          <div className="aws-card-pop mt-2.5 flex flex-col items-center rounded-[6px] border border-[#ec7211] bg-[#232f3e] px-4 py-2.5 text-center text-white">
            <span className="text-xs font-bold text-[#ff9900]">Ready-Made SaaS</span>
            <span className="mt-0.5 text-[10px] text-[#d5dbdb]">New cloud product</span>
          </div>
        )}

        {id === 'replatform' && (
          <div className="aws-card-pop mt-2.5 flex items-center gap-2">
            <div className="rounded-[5px] bg-[#232f3e] px-3 py-2 text-center text-white">
              <span className="block text-[11px] font-bold">App</span>
              <span className="text-[9px] text-[#d5dbdb]">Same code</span>
            </div>
            <span className="text-xs font-bold text-[#545b64]">+</span>
            <div className="overflow-hidden rounded-[5px] border border-[#d5dbdb] bg-white text-center">
              <div className="h-[3px] w-full bg-[#ec7211]" />
              <div className="px-3 py-1.5">
                <span className="block text-[11px] font-bold text-[#16191f]">Amazon RDS</span>
                <span className="text-[9px] text-[#545b64]">Managed DB</span>
              </div>
            </div>
          </div>
        )}

        {id === 'refactor' && (
          <div className="aws-card-pop mt-2.5 flex items-center gap-1.5">
            {['Lambda', 'DynamoDB', 'S3'].map((svc) => (
              <div
                key={svc}
                className="overflow-hidden rounded-[5px] border border-[#d5dbdb] bg-white text-center"
              >
                <div className="h-[3px] w-full bg-[#1d8102]" />
                <div className="px-2.5 py-1.5">
                  <span className="block text-[11px] font-bold text-[#16191f]">{svc}</span>
                  <span className="text-[9px] text-[#545b64]">Cloud-native</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
