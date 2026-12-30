"use client";

import { useShortlist } from "@/lib/shortlist";

type SaveButtonProps = {
  type: "course" | "university";
  slug: string;
  label?: string;
};

export default function SaveButton({ type, slug, label }: SaveButtonProps) {
  const { isSaved, toggleSave } = useShortlist();
  const saved = isSaved(type, slug);

  return (
    <button
      type="button"
      className={`save-btn ${saved ? "save-btn--active" : ""}`}
      onClick={() => toggleSave(type, slug)}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${label ?? type} from shortlist`
          : `Save ${label ?? type} to shortlist`
      }
    >
      <span aria-hidden="true">{saved ? "★" : "☆"}</span>
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
