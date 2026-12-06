"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useApi } from "@/lib/use-api";
import { fieldClass, outlineButtonClass } from "./format";

export const FollowUpForm = ({ inquiryId }: { inquiryId: string }) => {
  const api = useApi();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [dueOn, setDueOn] = useState("");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!open) {
    return (
      <button type="button" className="self-start text-base font-medium hover:underline" onClick={() => setOpen(true)}>
        Add follow-up
      </button>
    );
  }

  const save = async () => {
    setSaving(true);
    setFailed(false);
    const { error } = await api.POST("/admin/inquiries/{inquiry_id}/follow-ups", {
      params: { path: { inquiry_id: inquiryId } },
      body: { title, due_on: dueOn },
    });
    setSaving(false);
    if (error) {
      setFailed(true);
      return;
    }
    setTitle("");
    setDueOn("");
    setOpen(false);
    router.refresh();
  };

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className="flex flex-col gap-2 text-sm text-sotn-grey-dark">
        Follow-up
        <input
          required
          maxLength={200}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to happen…"
          className={`${fieldClass} h-11 text-foreground placeholder:text-sotn-grey-mid`}
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-sotn-grey-dark">
        Due date
        <input
          required
          type="date"
          value={dueOn}
          onChange={(event) => setDueOn(event.target.value)}
          className={`${fieldClass} h-11 text-foreground`}
        />
      </label>
      <div className="flex gap-2">
        <Button type="submit" variant="outline" className={outlineButtonClass} disabled={saving || !title.trim()}>
          {saving ? "Saving…" : "Save follow-up"}
        </Button>
        <Button type="button" variant="ghost" className="h-11 rounded-xl px-4 text-base" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-sm text-sotn-red-mid">
          Couldn&apos;t save the follow-up. Try again.
        </p>
      )}
    </form>
  );
};
