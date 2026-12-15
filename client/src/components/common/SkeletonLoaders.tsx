// Clean neutral AWS shimmer skeletons for API-backed admin lists and exam generation.
export function AdminQuestionListSkeleton() {
  return (
    <div className="divide-y divide-[#eaeded]" aria-label="Loading exam questions">
      {[1, 2, 3, 4, 5, 6].map((row) => (
        <div key={row} className="flex items-start justify-between gap-4 py-3.5">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-4/5 animate-pulse rounded-[3px] bg-[#eaeded]" />
            <div className="h-3 w-2/5 animate-pulse rounded-[3px] bg-[#f2f3f3]" />
          </div>
          <div className="flex shrink-0 gap-2">
            <div className="h-4 w-8 animate-pulse rounded-[3px] bg-[#eaeded]" />
            <div className="h-4 w-11 animate-pulse rounded-[3px] bg-[#eaeded]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExamRunnerSkeleton() {
  return (
    <div
      className="aws-card flex h-full min-h-0 flex-col overflow-hidden"
      aria-label="Generating practice exam"
    >
      <div className="aws-card-header flex shrink-0 items-center justify-between px-6 py-4">
        <div className="space-y-2">
          <div className="h-3 w-40 animate-pulse rounded-[3px] bg-[#eaeded]" />
          <div className="h-4 w-28 animate-pulse rounded-[3px] bg-[#eaeded]" />
        </div>
        <div className="h-3.5 w-16 animate-pulse rounded-[3px] bg-[#eaeded]" />
      </div>

      <div className="h-1.5 w-full shrink-0 bg-[#eaeded]" />

      <div className="flex-1 space-y-4 px-6 py-6">
        <div className="h-5 w-3/4 animate-pulse rounded-[3px] bg-[#eaeded]" />
        <div className="h-5 w-1/2 animate-pulse rounded-[3px] bg-[#f2f3f3]" />
        <div className="mt-5 space-y-2.5">
          {[1, 2, 3, 4].map((opt) => (
            <div
              key={opt}
              className="h-12 w-full animate-pulse rounded-[4px] border border-[#eaeded] bg-[#fafafa]"
            />
          ))}
        </div>
      </div>

      <div className="aws-card-footer flex shrink-0 items-center justify-between px-6 py-3.5">
        <div className="h-7 w-20 animate-pulse rounded-[20px] bg-[#eaeded]" />
        <div className="h-7 w-28 animate-pulse rounded-[20px] bg-[#eaeded]" />
      </div>
    </div>
  );
}
