// Visual connection cards contrasting S3 (Object), EBS (Block), EFS (File), Glacier, and AWS Backup.
export function StorageBackupsVisual() {
  return (
    <div className="my-6 rounded-[8px] border border-[#d5dbdb] bg-[#f7f8f9] p-5">
      <h2 className="text-base font-bold text-[#16191f]">Storage &amp; Backups</h2>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
          <div className="h-[3px] w-full bg-[#1d8102]" />
          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#16191f]">Amazon S3</h3>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold text-[#1d8102]">
                  Object Storage
                </span>
              </div>

              <div className="mt-3 flex h-24 flex-col items-center justify-center rounded-[6px] border border-[#eaeded] bg-[#fafafa] px-3 text-center">
                <div className="rounded-[5px] bg-[#232f3e] px-3.5 py-1.5 text-xs font-bold text-white">
                  Cloud File Bucket
                </div>
                <span className="mt-1.5 text-[10px] font-semibold text-[#545b64]">
                  Photos · Videos · Backups · Static Sites
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#414d5c]">
                Object storage for any file like images, videos, PDFs, or code files. Scales to virtually unlimited data
                (like Google Drive for developers).
              </p>
            </div>

            <div className="mt-3 rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-3 py-2 text-[11px] leading-snug text-[#414d5c]">
              <strong className="text-[#16191f]">S3 Glacier:</strong> Lowest-cost long-term archive (plan for retrieval
              wait times and fees).
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
          <div className="h-[3px] w-full bg-[#ec7211]" />
          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#16191f]">Amazon EBS</h3>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold text-[#ec7211]">
                  Block Storage
                </span>
              </div>

              <div className="mt-3 flex h-24 items-center justify-center gap-2 rounded-[6px] border border-[#eaeded] bg-[#fafafa] px-3">
                <div className="rounded-[5px] bg-[#232f3e] px-2.5 py-2 text-[11px] font-bold text-white">1 EC2</div>
                <span className="text-xs font-bold text-[#545b64]">━━</span>
                <div className="rounded-[5px] border border-[#d5dbdb] bg-white px-2.5 py-2 text-[11px] font-bold text-[#16191f]">
                  EBS Drive
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#414d5c]">
                Acts like a virtual SSD or memory card plugged into a single EC2 server where you install the OS,
                frameworks, and software.
              </p>
            </div>

            <div className="mt-3 rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-3 py-2 text-[11px] text-[#545b64]">
              Best for operating systems, apps, and databases on one EC2 instance.
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#d5dbdb] bg-white">
          <div className="h-[3px] w-full bg-[#0073bb]" />
          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#16191f]">Amazon EFS</h3>
                <span className="rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-2 py-0.5 text-[10px] font-bold text-[#0073bb]">
                  File Storage
                </span>
              </div>

              <div className="mt-3 flex h-24 flex-col items-center justify-center gap-1.5 rounded-[6px] border border-[#eaeded] bg-[#fafafa] px-3">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-[4px] bg-[#232f3e] px-2 py-1 text-[10px] font-bold text-white">EC2 #1</span>
                  <span className="rounded-[4px] bg-[#232f3e] px-2 py-1 text-[10px] font-bold text-white">EC2 #2</span>
                  <span className="rounded-[4px] bg-[#232f3e] px-2 py-1 text-[10px] font-bold text-white">EC2 #3</span>
                </div>
                <div className="rounded-[4px] border border-[#d5dbdb] bg-white px-3 py-1 text-[10px] font-bold text-[#16191f]">
                  Shared EFS Network Drive
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#414d5c]">
                A shared network file drive that multiple EC2 servers can access at the same time. Think of it like EBS
                shared across many servers.
              </p>
            </div>

            <div className="mt-3 rounded-[4px] border border-[#eaeded] bg-[#fafafa] px-3 py-2 text-[11px] text-[#545b64]">
              Best when several servers need the exact same shared files simultaneously.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 rounded-[6px] border border-[#d5dbdb] bg-white px-4 py-3 text-xs text-[#16191f]">
        <span className="rounded-[4px] bg-[#232f3e] px-2.5 py-0.5 text-[11px] font-bold text-white">AWS Backup</span>
        <span className="text-[#414d5c]">
          Just like AWS Migration Hub is a central dashboard for migrations, AWS Backup is a central dashboard and
          automation manager for backups across AWS services and on-premises storage.
        </span>
      </div>
    </div>
  );
}
