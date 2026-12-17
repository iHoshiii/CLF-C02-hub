interface DatabaseCard {
  id: string;
  name: string;
  badge: string;
  color: string;
  model: string;
  bestFor: string;
}

const DATABASES: DatabaseCard[] = [
  {
    id: 'rds',
    name: 'Amazon RDS',
    badge: 'Managed SQL · Server-based',
    color: '#0073bb',
    model: 'A managed relational (SQL) database supporting engines like MySQL, PostgreSQL, Oracle, and SQL Server. AWS handles setup, patching, and maintenance, though it is not serverless (you choose the server size).',
    bestFor: 'Traditional apps, financial records, and complex SQL queries.',
  },
  {
    id: 'dynamodb',
    name: 'Amazon DynamoDB',
    badge: 'Serverless NoSQL',
    color: '#ec7211',
    model: 'A managed NoSQL database that is schemaless (key-value and document data) and fully serverless. Like RDS, AWS manages it for you, with zero servers to size or maintain.',
    bestFor: 'Apps needing ultra-fast speed and massive automatic scaling like gaming or shopping carts.',
  },
  {
    id: 'aurora',
    name: 'Amazon Aurora',
    badge: 'MySQL & PostgreSQL',
    color: '#005276',
    model: 'Like RDS, Aurora is a managed SQL database compatible with MySQL and PostgreSQL only. It is faster, more scalable, and more resilient than normal RDS, costs more, and can run either serverless or server-based.',
    bestFor: 'High-performance MySQL or PostgreSQL workloads needing higher speed and resilience.',
  },
];

// Side-by-side comparison cards for Amazon RDS, DynamoDB, and Aurora plus EC2 cost note.
export function CoreDatabasesCards() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">Databases (RDS, DynamoDB &amp; Aurora)</h2>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {DATABASES.map((db) => (
          <div
            key={db.id}
            className="flex flex-col overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white"
          >
            <div style={{ backgroundColor: db.color }} className="h-[3px] w-full" />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#16191f]">{db.name}</h3>
                  <span
                    style={{ color: db.color }}
                    className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold"
                  >
                    {db.badge}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#16191f]">{db.model}</p>
              </div>

              <div className="mt-3.5 border-t border-[#eaeded] pt-3 text-xs leading-relaxed text-[#414d5c]">
                <p>
                  <strong className="text-[#16191f]">Best for:</strong> {db.bestFor}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-[6px] border border-[#d5dbdb] bg-white px-4 py-3 text-xs leading-relaxed text-[#16191f]">
        <strong>Cost Note:</strong> Amazon RDS costs more than running a database yourself on Amazon EC2 because RDS is
        a managed service where AWS handles setup, operating system patching, and backups for you.
      </div>
    </div>
  );
}
