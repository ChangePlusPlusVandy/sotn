import type { components } from "@/lib/api-types";
import { api } from "@/lib/api";

export type InquiryRole = components["schemas"]["InquiryRole"];
export type Program = components["schemas"]["ProgramPublic"];

// Every role the backend knows. `satisfies` makes the type check fail when api-types gains
// a role that is not listed here, so a new role cannot silently show no programs.
const ROLE_FLAGS = {
  athlete: true,
  volunteer: true,
  partner: true,
  donor: true,
} satisfies Record<InquiryRole, true>;
const ROLES = Object.keys(ROLE_FLAGS) as InquiryRole[];

// Turns a value from the URL into a role, or undefined if it isn't one.
export const parseRole = (value: string | string[] | undefined): InquiryRole | undefined =>
  ROLES.find((role) => role === value);

// Active programs for one role, from the public GET /programs endpoint.
// Returns null when the backend can't be reached or answers with an error, so a page
// can show a message instead of crashing. An empty array means "no matching programs".
export const getPrograms = async (role: InquiryRole): Promise<Program[] | null> => {
  try {
    const { data, error, response } = await api.GET("/programs", {
      params: { query: { role } },
    });
    if (error) {
      console.error(`GET /programs failed with status ${response.status}`);
      return null;
    }
    return data;
  } catch (err) {
    console.error("GET /programs failed", err); // openapi-fetch throws on network errors
    return null;
  }
};
