import type { Inquiry } from "@/components/triage/inquiry-labels";

// Fake inquiries matching the backend's InquiryRead shape, newest first like GET /admin/inquiries.
// [name, role, status, zip, region, email, phone]
const ROWS: [
  string,
  Inquiry["role"],
  Inquiry["status"],
  string,
  NonNullable<Inquiry["region"]>,
  string | null,
  string | null,
][] = [
  ["Aisha Robinson", "athlete", "new", "37902", "east", "aisha.robinson@example.com", null],
  ["Ben Carter", "athlete", "needs_review", "37203", "middle", "ben.carter@example.com", "615-555-0142"],
  ["Chloe Nguyen", "volunteer", "assigned", "38103", "west", "chloe.nguyen@example.com", null],
  ["Diego Alvarez", "volunteer", "contacted", "38501", "middle", "diego.alvarez@example.com", null],
  ["Elena Park", "partner", "referred", "37402", "east", "elena.park@example.com", "423-555-0187"],
  ["Frankie Doyle", "partner", "new", "37604", "east", null, "423-555-0110"],
  ["Gabby Suarez", "donor", "closed", "37064", "middle", "gabby.suarez@example.com", null],
  ["Henry Blake", "partner", "new", "38301", "west", "henry.blake@example.com", null],
  ["Iris Chen", "athlete", "new", "38506", "middle", "iris.chen@example.com", null],
  ["Jonah Weiss", "volunteer", "needs_review", "37421", "east", "jonah.weiss@example.com", null],
  ["Kaya Patel", "athlete", "assigned", "37919", "east", "kaya.patel@example.com", "865-555-0133"],
  ["Liam O'Neill", "athlete", "contacted", "37211", "middle", "liam.o.neill@example.com", null],
  ["Maya Brooks", "athlete", "new", "38117", "west", "maya.brooks@example.com", null],
  ["Noah Fields", "volunteer", "referred", "38583", "middle", "noah.fields@example.com", null],
  ["Olive Ramos", "partner", "needs_review", "37343", "east", "olive.ramos@example.com", null],
  ["Priya Singh", "partner", "closed", "37620", "east", "priya.singh@example.com", null],
  ["Quinn Larson", "donor", "new", "37027", "middle", "quinn.larson@example.com", "615-555-0199"],
  ["Ravi Bhatt", "partner", "assigned", "38305", "west", "ravi.bhatt@example.com", null],
  ["Sasha Kim", "athlete", "needs_review", "38555", "middle", null, "931-555-0164"],
  ["Tomas Herrera", "volunteer", "contacted", "37411", "east", "tomas.herrera@example.com", null],
  ["Uma Desai", "athlete", "referred", "37917", "east", "uma.desai@example.com", null],
  ["Vera Popov", "athlete", "new", "37013", "middle", "vera.popov@example.com", null],
  ["Wes Ackerman", "athlete", "assigned", "38016", "west", "wes.ackerman@example.com", null],
  ["Xio Vega", "volunteer", "closed", "38501", "middle", "xio.vega@example.com", null],
  ["Yasmin Hart", "volunteer", "new", "37405", "east", "yasmin.hart@example.com", null],
  ["Zeke Morales", "partner", "contacted", "37601", "east", "zeke.morales@example.com", null],
  ["Amelia Ford", "donor", "needs_review", "37067", "middle", "amelia.ford@example.com", null],
  ["Bruno Hall", "partner", "referred", "38134", "west", "bruno.hall@example.com", null],
  ["Cora Yates", "athlete", "contacted", "38506", "middle", "cora.yates@example.com", null],
  ["Devi Rao", "volunteer", "new", "37415", "east", "devi.rao@example.com", null],
];

const ASSIGNEES = [
  "Lynda Christel",
  "Ana Whitfield",
  "Marcus Reid",
  "Priya Nair",
  "Devon Kim",
  "Jamal Foster",
  "Rosa Delgado",
  "Sam Chen",
  "Kate O'Rourke",
];

const FIRST_SUBMITTED = Date.UTC(2026, 9, 19, 15);
const DAY_MS = 24 * 60 * 60 * 1000;

export const SAMPLE_INQUIRIES: Inquiry[] = ROWS.map(([name, role, status, zip, region, email, phone], index) => {
  const createdAt = new Date(FIRST_SUBMITTED - index * DAY_MS).toISOString();
  return {
    id: `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
    role,
    status,
    submitter_relationship: "self",
    participant_name: null,
    contact_name: name,
    contact_email: email,
    contact_phone: phone,
    zip_code: zip,
    region,
    county: null,
    city: null,
    assignee_name: ASSIGNEES[index % ASSIGNEES.length],
    answers: {},
    created_at: createdAt,
    updated_at: createdAt,
  };
});
