"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useApi } from "@/lib/use-api";
import { fieldClass, outlineButtonClass } from "./format";

export const NoteForm = ({ inquiryId }: { inquiryId: string }) => {
  const api = useApi();
  const router = useRouter();
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = async () => {
    setSaving(true);
    setFailed(false);
    const { error } = await api.POST("/admin/inquiries/{inquiry_id}/notes", {
      params: { path: { inquiry_id: inquiryId } },
      body: { body },
    });
    setSaving(false);
    if (error) {
      setFailed(true);
      return;
    }
    setBody("");
    router.refresh();
  };

  return (
    <form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className="flex w-full flex-col gap-2 text-sm text-sotn-grey-dark">
        New note
        <textarea
          value={body}
          maxLength={5000}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Write a note for staff…"
          className={`${fieldClass} h-25 resize-y py-3 text-foreground placeholder:text-sotn-grey-mid`}
        />
      </label>
      <Button type="submit" variant="outline" className={outlineButtonClass} disabled={saving || !body.trim()}>
        {saving ? "Saving…" : "Add note"}
      </Button>
      {failed && (
        <p role="alert" className="text-sm text-sotn-red-mid">
          Couldn&apos;t save the note. Try again.
        </p>
      )}
    </form>
  );
};
