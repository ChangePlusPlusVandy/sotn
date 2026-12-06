import type { components } from "@/lib/api-types";

// The API has no assignee on an inquiry yet, so only the sample data sets assignee_name.
export type Inquiry = components["schemas"]["InquiryRead"] & { assignee_name?: string | null };
export type InquiryStatus = components["schemas"]["InquiryStatus"];
export type InquiryRole = components["schemas"]["InquiryRole"];
export type Region = components["schemas"]["Region"];

export const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  needs_review: "Needs review",
  assigned: "Assigned",
  contacted: "Contacted",
  referred: "Referred",
  closed: "Closed",
};

export const ROLE_LABELS: Record<InquiryRole, string> = {
  athlete: "Athlete",
  volunteer: "Volunteer",
  partner: "Partner",
  donor: "Donor",
};

export const REGION_LABELS: Record<Region, string> = {
  east: "East TN",
  middle: "Middle TN",
  west: "West TN",
};
