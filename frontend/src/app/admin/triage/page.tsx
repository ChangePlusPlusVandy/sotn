import { auth } from "@clerk/nextjs/server";
import { REGION_LABELS, STATUS_LABELS, type InquiryStatus, type Region } from "@/components/triage/inquiry-labels";
import { TriageList, type TriageFilters } from "@/components/triage/triage-list";
import { getServerApi } from "@/lib/api-server";

const PAGE_SIZE = 12;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

const TriagePage = async ({ searchParams }: PageProps<"/admin/triage">) => {
  await auth.protect();
  const params = await searchParams;

  // Ignore values that aren't real statuses or regions, so a hand-edited URL can't break the page.
  const status = first(params.status);
  const region = first(params.region);
  const filters: TriageFilters = {
    q: first(params.q).trim(),
    status: Object.hasOwn(STATUS_LABELS, status) ? (status as InquiryStatus) : "",
    region: Object.hasOwn(REGION_LABELS, region) ? (region as Region) : "",
    page: Math.max(1, Math.floor(Number(first(params.page))) || 1),
  };

  const api = await getServerApi();
  const { data, error } = await api.GET("/admin/inquiries", {
    params: {
      query: {
        q: filters.q || undefined,
        status: filters.status || undefined,
        region: filters.region || undefined,
        page: filters.page,
        page_size: PAGE_SIZE,
      },
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-[-0.02em]">Intake triage</h1>
        <p className="text-sm text-sotn-grey-dark">Review new requests and route them to the right team.</p>
      </div>
      {error ? (
        <p>Couldn&apos;t load intakes.</p>
      ) : (
        <TriageList inquiries={data.items} total={data.total} pageSize={PAGE_SIZE} filters={filters} />
      )}
    </div>
  );
};

export default TriagePage;
