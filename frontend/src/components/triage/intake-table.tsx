import Link from "next/link";
import { formatDate } from "./format";
import { REGION_LABELS, ROLE_LABELS, type Inquiry } from "./inquiry-labels";
import { StatusBadge } from "./status-badge";

const COLUMNS = ["Intake", "Status", "Assignee", "Submitted", "Action"];

export const IntakeRow = ({ inquiry }: { inquiry: Inquiry }) => {
  const group = [ROLE_LABELS[inquiry.role], inquiry.region && REGION_LABELS[inquiry.region]]
    .filter(Boolean)
    .join(" · ");

  return (
    <tr className="border-b border-sotn-grey-light/50 last:border-b-0">
      <td className="px-4 py-2.5">
        <p className="text-base leading-5 font-medium">{inquiry.contact_name}</p>
        <p className="mt-0.5 text-sotn-grey-dark">{group}</p>
      </td>
      <td className="px-4 py-2.5">
        <StatusBadge status={inquiry.status} />
      </td>
      {/* Inquiries have no assignee in the API yet. */}
      <td className="px-4 py-2.5 text-sotn-grey-dark">Unassigned</td>
      <td className="px-4 py-2.5 whitespace-nowrap text-sotn-grey-dark">{formatDate(inquiry.created_at)}</td>
      <td className="px-4 py-2.5 whitespace-nowrap">
        <Link href={`/admin/triage/${inquiry.id}`} className="text-sotn-grey-dark hover:text-foreground">
          Open →
        </Link>
      </td>
    </tr>
  );
};

export const IntakeTable = ({ inquiries }: { inquiries: Inquiry[] }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-sotn-grey-light bg-white">
      <table className="w-full text-left text-sm leading-4">
        <thead className="border-b border-sotn-grey-light/50 text-sotn-grey-dark">
          <tr>
            {COLUMNS.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inquiries.length > 0 ? (
            inquiries.map((inquiry) => <IntakeRow key={inquiry.id} inquiry={inquiry} />)
          ) : (
            <tr>
              <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-sotn-grey-dark">
                No intakes match these filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
