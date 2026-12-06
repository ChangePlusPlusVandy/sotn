import { STATUS_LABELS, type InquiryStatus } from "./inquiry-labels";

export const StatusBadge = ({ status }: { status: InquiryStatus }) => {
  return (
    <span className="inline-flex items-center rounded-md bg-sotn-grey-light/25 px-2.5 py-1 text-sm leading-4 whitespace-nowrap">
      {STATUS_LABELS[status]}
    </span>
  );
};
