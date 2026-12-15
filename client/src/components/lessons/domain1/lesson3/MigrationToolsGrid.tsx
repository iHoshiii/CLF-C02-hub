interface MigrationTool {
  id: string;
  name: string;
  tag: string;
  color: string;
  summary: string;
}

const TOOLS: MigrationTool[] = [
  {
    id: 'snowball',
    name: 'AWS Snowball',
    tag: 'Offline transfer',
    color: '#ec7211',
    summary: 'A durable physical device (like a hard drive) that AWS ships to you so you can store massive data on it and ship it back to AWS for them to upload into the cloud.',
  },
  {
    id: 'sct',
    name: 'AWS SCT',
    tag: 'Engine convert',
    color: '#005276',
    summary: 'Schema Conversion Tool translates your database schema from one SQL engine to another before migration (for example, switching from Oracle or SQL Server to PostgreSQL or MySQL).',
  },
  {
    id: 'dms',
    name: 'AWS DMS',
    tag: 'Live DB move',
    color: '#0073bb',
    summary: 'Database Migration Service acts as the data mover that transfers your actual database records (like users and orders) into AWS with minimal downtime once the target schema is ready.',
  },
  {
    id: 'hub',
    name: 'AWS Migration Hub',
    tag: 'Central tracker',
    color: '#232f3e',
    summary: 'Acts like a centralized admin dashboard where you can discover servers, watch what apps and data are being transferred, and track migration progress in one place.',
  },
];

function ToolIcon({ id, color }: { id: string; color: string }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-5 w-5',
    'aria-hidden': true,
  };
  if (id === 'snowball') {
    return (
      <svg {...props}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
      </svg>
    );
  }
  if (id === 'dms') {
    return (
      <svg {...props}>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    );
  }
  if (id === 'sct') {
    return (
      <svg {...props}>
        <path d="M7 7h10l-3-3M17 17H7l3 3" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <rect x="3" y="4" width="7" height="7" rx="1" />
      <rect x="14" y="4" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="18" height="6" rx="1" />
    </svg>
  );
}

// Four scannable AWS Migration Tool cards with crisp icons and one-line roles.
export function MigrationToolsGrid() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">Migration Tools</h2>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map((tool) => (
          <div
            key={tool.id}
            className="flex flex-col overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white"
          >
            <div style={{ backgroundColor: tool.color }} className="h-[3px] w-full" />
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#f2f3f3]">
                  <ToolIcon id={tool.id} color={tool.color} />
                </span>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold text-[#545b64]">
                  {tool.tag}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#16191f]">{tool.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#414d5c]">{tool.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
