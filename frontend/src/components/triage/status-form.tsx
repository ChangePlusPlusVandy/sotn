"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApi } from "@/lib/use-api";
import { fieldClass } from "./format";
import { STATUS_LABELS, type InquiryStatus } from "./inquiry-labels";

export const StatusForm = ({ inquiryId, current }: { inquiryId: string; current: InquiryStatus }) => {
  const api = useApi();
  const router = useRouter();
  const [status, setStatus] = useState(current);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = async () => {
    setSaving(true);
    setFailed(false);
    const { error } = await api.PATCH("/admin/inquiries/{inquiry_id}", {
      params: { path: { inquiry_id: inquiryId } },
      body: { status },
    });
    setSaving(false);
    if (error) {
      setFailed(true);
      return;
    }
    router.refresh();
  };

  return (
    <form
      className="flex flex-col items-start gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className="flex w-full max-w-75 flex-col gap-2 text-sm text-sotn-grey-dark">
        Intake status
        <span className="relative">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as InquiryStatus)}
            className={`${fieldClass} h-11 appearance-none pr-8 text-foreground`}
          >
            {(Object.entries(STATUS_LABELS) as [InquiryStatus, string][]).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-foreground" />
        </span>
      </label>
      <Button
        type="submit"
        disabled={saving || status === current}
        className="h-11 rounded-xl bg-sotn-red-mid px-4 text-base text-white hover:bg-sotn-red-dark"
      >
        {saving ? "Saving…" : "Save status"}
      </Button>
      {failed && (
        <p role="alert" className="text-sm text-sotn-red-mid">
          Couldn&apos;t save the status. Try again.
        </p>
      )}
    </form>
  );
};
