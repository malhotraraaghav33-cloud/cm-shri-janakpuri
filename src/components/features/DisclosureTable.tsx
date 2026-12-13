import { CheckCircle2, Clock, Download, FileX } from 'lucide-react';
import { DisclosureSection } from '../../types';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';

interface DisclosureTableProps {
  section: DisclosureSection;
}

export function DisclosureTable({ section }: DisclosureTableProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-text-secondary">{section.description}</p>

      <div className="overflow-x-auto border border-border-subtle rounded-[6px]">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-bg-soft border-b border-border-subtle text-xs font-semibold text-navy-primary uppercase tracking-wider">
              <th className="py-3 px-4 w-[32%]">Particular / Document</th>
              <th className="py-3 px-4 w-[38%]">Details / Verification Note</th>
              <th className="py-3 px-4 w-[16%]">Status</th>
              <th className="py-3 px-4 w-[14%] text-right">Document</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm bg-white">
            {section.items.map((item) => {
              const isAvailable = Boolean(item.fileUrl);
              return (
                <tr key={item.id} className="hover:bg-bg-soft/50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-navy-primary align-top">
                    <div>{item.label}</div>
                    {item.verificationStatus !== 'verified' && (
                      <div className="mt-1.5">
                        <PlaceholderBadge status={item.verificationStatus} />
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-text-secondary align-top tabular-nums">
                    {item.valueOrNote}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <span
                      className={
                        item.documentStatus === 'Available'
                          ? 'inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary'
                          : 'inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary'
                      }
                    >
                      {item.documentStatus === 'Available' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-text-secondary shrink-0" aria-hidden="true" />
                      )}
                      {item.documentStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right align-top">
                    {isAvailable ? (
                      <a
                        href={item.fileUrl}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-navy-primary text-white text-xs font-medium hover:bg-navy-secondary transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="No document uploaded yet — pending verification by school administration"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-border-subtle bg-bg-soft text-xs font-medium text-text-secondary opacity-70 cursor-not-allowed"
                      >
                        <FileX className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pending</span>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
