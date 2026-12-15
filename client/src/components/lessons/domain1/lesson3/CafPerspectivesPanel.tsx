import { CAF_PERSPECTIVES, type CafPerspective } from '../../../../data/domain1/awsCafData';

// Clean two-column AWS cards contrasting Business vs Technical CAF perspectives at a glance.
export function CafPerspectivesPanel() {
  const businessItems = CAF_PERSPECTIVES.filter((p) => p.group === 'business');
  const technicalItems = CAF_PERSPECTIVES.filter((p) => p.group === 'technical');

  const renderCard = (title: string, accent: string, items: CafPerspective[]) => (
    <div className="overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
      <div style={{ backgroundColor: accent }} className="h-[3px] w-full" />
      <div className="border-b border-[#eaeded] px-4 py-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wide text-[#16191f]">{title}</h3>
      </div>
      <div className="divide-y divide-[#eaeded]">
        {items.map((item) => (
          <div key={item.id} className="px-4 py-3 transition-colors hover:bg-[#fafafa]">
            <p className="text-xs font-bold text-[#16191f]">{item.name}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#545b64]">{item.role}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      {renderCard('Business Perspectives', '#ec7211', businessItems)}
      {renderCard('Technical Perspectives', '#005276', technicalItems)}
    </div>
  );
}
