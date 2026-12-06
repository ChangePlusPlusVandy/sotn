"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fieldClass, outlineButtonClass } from "./format";
import { IntakeTable } from "./intake-table";
import {
  REGION_LABELS,
  STATUS_LABELS,
  type Inquiry,
  type InquiryStatus,
  type Region,
} from "./inquiry-labels";

const SEARCH_DELAY_MS = 300;

export type TriageFilters = {
  q: string;
  status: InquiryStatus | "";
  region: Region | "";
  page: number;
};

// Filters and the page number live in the URL, so the server does the filtering and paging.
const triageHref = ({ q, status, region, page }: TriageFilters) => {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (status) params.set("status", status);
  if (region) params.set("region", region);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/triage?${query}` : "/admin/triage";
};

const FilterSelect = <T extends string>({
  label,
  value,
  allLabel,
  options,
  onChange,
}: {
  label: string;
  value: T | "";
  allLabel: string;
  options: Record<T, string>;
  onChange: (value: T | "") => void;
}) => {
  return (
    <label className="flex flex-1 flex-col gap-2 text-sm text-sotn-grey-dark">
      {label}
      <span className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value as T | "")}
          className={`${fieldClass} h-[42px] appearance-none pr-8 ${value ? "text-foreground" : "text-sotn-grey-mid"}`}
        >
          <option value="">{allLabel}</option>
          {(Object.entries(options) as [T, string][]).map(([optionValue, optionLabel]) => (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
      </span>
    </label>
  );
};

export const TriageList = ({
  inquiries,
  total,
  pageSize,
  filters,
}: {
  inquiries: Inquiry[];
  total: number;
  pageSize: number;
  filters: TriageFilters;
}) => {
  const router = useRouter();
  const [search, setSearch] = useState(filters.q);
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Changing a filter goes back to the first page.
  const applyFilters = (changes: Partial<TriageFilters>) => {
    clearTimeout(searchTimer.current);
    router.replace(triageHref({ ...filters, q: search.trim(), ...changes, page: 1 }));
  };

  const start = (filters.page - 1) * pageSize;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-3">
        <label className="flex flex-1 flex-col gap-2 text-sm text-sotn-grey-dark">
          Search
          <input
            type="search"
            value={search}
            onChange={(event) => {
              const value = event.target.value;
              setSearch(value);
              clearTimeout(searchTimer.current);
              searchTimer.current = setTimeout(() => applyFilters({ q: value.trim() }), SEARCH_DELAY_MS);
            }}
            placeholder="Name or email…"
            className={`${fieldClass} h-[42px] text-foreground placeholder:text-sotn-grey-mid`}
          />
        </label>
        <FilterSelect
          label="Status"
          value={filters.status}
          allLabel="All statuses"
          options={STATUS_LABELS}
          onChange={(status) => applyFilters({ status })}
        />
        <FilterSelect
          label="Region"
          value={filters.region}
          allLabel="All regions"
          options={REGION_LABELS}
          onChange={(region) => applyFilters({ region })}
        />
      </div>

      <IntakeTable inquiries={inquiries} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-sotn-grey-dark">
          {inquiries.length > 0
            ? `Showing ${start + 1}–${start + inquiries.length} of ${total} intakes`
            : "No intakes"}
        </p>
        <div className="flex gap-2">
          {filters.page > 1 && (
            <Button asChild variant="outline" className={outlineButtonClass}>
              <Link href={triageHref({ ...filters, page: filters.page - 1 })}>← Previous</Link>
            </Button>
          )}
          {filters.page < pageCount && (
            <Button asChild variant="outline" className={outlineButtonClass}>
              <Link href={triageHref({ ...filters, page: filters.page + 1 })}>Next →</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
