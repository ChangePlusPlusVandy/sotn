// Temporary design fixtures from the Resource Portal Figma screens.
// Replace with authorized, user-specific data once the portal API is available.
// Never treat these sample records as a visitor's actual inquiry or assignment.
export const demoProfile = {
  name: "Aisha Robinson",
  firstName: "Aisha",
  role: "Athlete",
  region: "East TN",
} as const;

export const inquirySteps = [
  "Submitted", "Under review", "Routed", "Contacted", "Onboarded",
] as const;

export const demoInquiry = {
  completedSteps: 2,
  note: "You’ve been routed to the Sports Department. Ana Whitfield will reach out within 3 business days.",
  coordinator: "Ana Whitfield",
  coordinatorRole: "Regional Sports Director · Middle TN",
} as const;

export type PortalProgram = {
  id: string;
  title: string;
  summary: string;
  matched?: boolean;
};

export const programs: readonly PortalProgram[] = [
  { id: "sports", title: "Sports Programming", summary: "Year-round training and competition in local, regional, state, and national events.", matched: true },
  { id: "health-screenings", title: "Health Screenings", summary: "Free Healthy Athletes screenings: vision, dental, hearing, podiatry, and more.", matched: true },
  { id: "train-4-life", title: "Train 4 Life", summary: "Adaptive fitness training, assessments, and challenges, in person or virtual." },
  { id: "inclusive-health", title: "Inclusive Health Training", summary: "Disability-competency training for health systems, schools, and first responders." },
  { id: "unified-schools", title: "Unified Champion Schools", summary: "Unified Sports, inclusive youth leadership, and whole-school engagement." },
  { id: "athlete-leadership", title: "Athlete Leadership", summary: "Training for athletes to lead as speakers, mentors, ambassadors, and board members." },
  { id: "volunteer", title: "Volunteer", summary: "Individual, group, and corporate volunteering at events, screenings, and schools." },
  { id: "coaching", title: "Coaching", summary: "Certification, continuing education, and resources for coaches." },
  { id: "sponsors", title: "Sponsors & Corporate Partners", summary: "Sponsorship, cause marketing, and employee engagement partnerships." },
  { id: "give", title: "Give", summary: "One-time, monthly, planned, and major gifts with impact reporting." },
  { id: "vendors", title: "Vendors & Community Partners", summary: "Paid and in-kind support for events, health, sports, schools, and technology." },
];

export const resources = [
  { title: "Welcome to SOTN", kind: "Video", program: "Sports Programming" },
  { title: "Athlete Medical & Release Form", kind: "PDF", program: "Sports Programming" },
  { title: "First-Season Family Guide", kind: "Guide", program: "Sports Programming" },
  { title: "Healthy Athletes Screening Calendar", kind: "Link", program: "Health Screenings" },
] as const;

export const events = [
  { title: "Fall Bowling Regional", location: "Knoxville · East TN", date: "Nov 7, 2026", dateTime: "2026-11-07" },
  { title: "Healthy Athletes: Opening Eyes", location: "Nashville · Middle TN", date: "Nov 14, 2026", dateTime: "2026-11-14" },
  { title: "Unified Basketball Day", location: "Memphis · West TN", date: "Dec 5, 2026", dateTime: "2026-12-05" },
] as const;
