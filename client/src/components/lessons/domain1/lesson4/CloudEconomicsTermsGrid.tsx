interface CostTerm {
  id: string;
  name: string;
  tag: string;
  color: string;
  meaning: string;
}

const COST_TERMS: CostTerm[] = [
  {
    id: 'economies',
    name: 'Economies of Scale',
    tag: 'Bulk savings',
    color: '#0073bb',
    meaning: 'AWS buys hardware for hundreds of thousands of customers at once and passes volume discounts down as lower prices.',
  },
  {
    id: 'rightsizing',
    name: 'Rightsizing',
    tag: 'Match capacity',
    color: '#ec7211',
    meaning: 'Matching your server size to what your app actually needs instead of overbuying huge servers just in case.',
  },
  {
    id: 'licensing',
    name: 'License Included vs. BYOL',
    tag: 'Software rights',
    color: '#005276',
    meaning: 'With License Included, the software license is built into your AWS rate. With Bring Your Own License (BYOL), you reuse licenses you already bought and pay AWS only for compute.',
  },
  {
    id: 'automation',
    name: 'Automation & Managed Services',
    tag: 'Lower labor cost',
    color: '#1d8102',
    meaning: 'Tools like AWS CloudFormation and managed services like Amazon RDS or DynamoDB reduce manual IT work and cut labor costs.',
  },
];

// Clean 2x2 grid of scannable CLF-C02 Cloud Economics key exam terms.
export function CloudEconomicsTermsGrid() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">Essential Terms</h2>

      <div className="mt-4 grid gap-3.5 md:grid-cols-2">
        {COST_TERMS.map((term) => (
          <div
            key={term.id}
            className="flex flex-col overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white"
          >
            <div style={{ backgroundColor: term.color }} className="h-[3px] w-full" />
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#16191f]">{term.name}</h3>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold text-[#545b64]">
                  {term.tag}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#414d5c]">{term.meaning}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
