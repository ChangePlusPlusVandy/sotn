import Link from "next/link";
import { notFound } from "next/navigation";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { DetailCard } from "@/components/triage/detail-card";
import { FollowUpForm } from "@/components/triage/follow-up-form";
import { formatDate, formatDateTime, formatDay, outlineButtonClass } from "@/components/triage/format";
import {
  REGION_LABELS,
  RELATIONSHIP_LABELS,
  ROLE_LABELS,
  STATUS_LABELS,
  type Inquiry,
} from "@/components/triage/inquiry-labels";
import { NoteForm } from "@/components/triage/note-form";
import { StatusForm } from "@/components/triage/status-form";
import { Button } from "@/components/ui/button";
import { getServerApi } from "@/lib/api-server";

// Notes store the author's Clerk user ID, so names are looked up from Clerk.
const getStaffNames = async (staffIds: string[]) => {
  const names = new Map<string, string>();
  if (staffIds.length === 0) return names;
  try {
    const client = await clerkClient();
    const { data } = await client.users.getUserList({ userId: staffIds, limit: staffIds.length });
    for (const user of data) {
      const name = user.fullName ?? user.primaryEmailAddress?.emailAddress;
      if (name) names.set(user.id, name);
    }
  } catch {
    // Notes still show without names if Clerk can't be reached.
  }
  return names;
};

// "support_needs" -> "Support needs"
const answerLabel = (key: string) => {
  const words = key.replace(/[_-]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const answerValue = (value: unknown): string => {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.map(answerValue).join(", ");
  return String(value);
};

// Nested groups (e.g. the athlete questions) are listed as their own rows.
const answerRows = (answers: Record<string, unknown>): [string, string][] =>
  Object.entries(answers).flatMap(([key, value]): [string, string][] => {
    if (value === null || value === undefined || value === "") return [];
    if (typeof value === "object" && !Array.isArray(value)) return answerRows(value as Record<string, unknown>);
    return [[answerLabel(key), answerValue(value)]];
  });

const whatToKnow = (inquiry: Inquiry): [string, string][] => {
  const place = [inquiry.city, inquiry.county].filter(Boolean).join(" / ");
  const submittedBy = [
    RELATIONSHIP_LABELS[inquiry.submitter_relationship],
    inquiry.participant_name && `for ${inquiry.participant_name}`,
  ]
    .filter(Boolean)
    .join(" ");

  return [
    ["Location", [place, inquiry.zip_code].filter(Boolean).join(" · ")],
    ["Submitted by", submittedBy],
    ...answerRows(inquiry.answers),
  ];
};

const InquiryDetailPage = async ({ params }: PageProps<"/admin/triage/[id]">) => {
  await auth.protect();
  const { id } = await params;
  const api = await getServerApi();

  const path = { inquiry_id: id };
  const [inquiryResult, notesResult, followUpsResult] = await Promise.all([
    api.GET("/admin/inquiries/{inquiry_id}", { params: { path } }),
    api.GET("/admin/inquiries/{inquiry_id}/notes", { params: { path, query: { page_size: 100 } } }),
    api.GET("/admin/follow-ups", { params: { query: { inquiry_id: id, page_size: 100 } } }),
  ]);

  // 422 means the ID in the URL isn't a valid UUID.
  if ([404, 422].includes(inquiryResult.response.status)) notFound();
  const inquiry = inquiryResult.data;
  if (!inquiry) throw new Error("Couldn't load the inquiry");

  const notes = notesResult.data?.items ?? [];
  const openFollowUps = (followUpsResult.data?.items ?? []).filter((followUp) => followUp.status !== "complete");
  const staffNames = await getStaffNames([...new Set(notes.map((note) => note.author_staff_id))]);

  const summary = [
    `${STATUS_LABELS[inquiry.status]} intake`,
    `Submitted ${formatDate(inquiry.created_at)}`,
    ROLE_LABELS[inquiry.role],
    inquiry.region && REGION_LABELS[inquiry.region],
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex max-w-5xl flex-col gap-10">
      <div className="flex flex-col gap-2">
        <Link href="/admin/triage" className="mb-4 self-start font-medium hover:underline">
          ← Back to intake list
        </Link>
        <h1 className="text-4xl font-bold tracking-[-0.02em]">{inquiry.contact_name}</h1>
        <p className="text-sotn-grey-dark">{summary}</p>
      </div>

      <DetailCard title="Update this intake">
        {/* Keyed so the dropdown resets to the saved status after a refresh. */}
        <StatusForm key={inquiry.status} inquiryId={inquiry.id} current={inquiry.status} />
      </DetailCard>

      <div className="grid gap-9 lg:grid-cols-2">
        <DetailCard title="What to know">
          <dl className="grid grid-cols-[9.5rem_1fr] gap-x-2 gap-y-4">
            {whatToKnow(inquiry).map(([label, value], index) => (
              <div key={index} className="contents">
                <dt className="text-sm leading-5 text-sotn-grey-dark">{label}</dt>
                <dd className="leading-5 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </DetailCard>

        <DetailCard title="Contact and follow-up">
          <div className="text-sm">
            {inquiry.contact_email && <p className="break-all">{inquiry.contact_email}</p>}
            {inquiry.contact_phone && <p>{inquiry.contact_phone}</p>}
          </div>
          {inquiry.contact_email && (
            <Button asChild variant="outline" className={`${outlineButtonClass} self-start`}>
              <a href={`mailto:${inquiry.contact_email}`}>Send message</a>
            </Button>
          )}
          <hr className="border-sotn-grey-light" />
          {followUpsResult.error ? (
            <p className="text-sm">Couldn&apos;t load follow-ups.</p>
          ) : openFollowUps.length > 0 ? (
            <ul className="flex flex-col gap-2 text-sm">
              {openFollowUps.map((followUp) => (
                <li key={followUp.id}>
                  Due {formatDay(followUp.due_on)} · {followUp.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-sotn-grey-dark">No open follow-ups.</p>
          )}
          <FollowUpForm inquiryId={inquiry.id} />
        </DetailCard>
      </div>

      <DetailCard title="Staff notes">
        {notesResult.error ? (
          <p className="text-sm">Couldn&apos;t load notes.</p>
        ) : notes.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {notes.map((note) => (
              <li key={note.id} className="flex flex-col gap-2">
                <p className="text-sm text-sotn-grey-dark">
                  {[formatDateTime(note.created_at), staffNames.get(note.author_staff_id)].filter(Boolean).join(" · ")}
                </p>
                <p className="break-words whitespace-pre-wrap">{note.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-sotn-grey-dark">No notes yet.</p>
        )}
        <NoteForm inquiryId={inquiry.id} />
      </DetailCard>
    </div>
  );
};

export default InquiryDetailPage;
