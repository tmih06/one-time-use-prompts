import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import { SORT_OPTIONS } from "@/lib/gallery-utils";

export function GallerySort() {
  return (
    <div data-gallery-sort className="relative shrink-0">
      <button
        type="button"
        data-gallery-sort-button
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-controls="gallery-sort-menu"
        aria-labelledby="gallery-sort-caption gallery-sort-selection"
        className="press flex h-11 w-full items-center gap-2 rounded-full bg-surface px-4 text-sm hover:bg-surface-raised"
      >
        <ArrowUpDown aria-hidden="true" className="size-4 text-muted-foreground" />
        <span id="gallery-sort-caption" className="text-muted-foreground">
          Sort by
        </span>
        <span
          id="gallery-sort-selection"
          data-gallery-sort-label
          className="ms-auto ps-2 font-medium text-foreground"
        >
          {SORT_OPTIONS[0].label}
        </span>
        <ChevronDown
          aria-hidden="true"
          data-gallery-sort-chevron
          className="size-3.5 text-muted-foreground"
        />
      </button>
      <div
        id="gallery-sort-menu"
        data-gallery-sort-menu
        role="listbox"
        aria-label="Sort prompts"
        hidden
        className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-56 max-w-full rounded-2xl bg-surface-raised p-1.5 shadow-xl shadow-black/20 ring-1 ring-foreground/5 lg:max-w-none"
      >
        {SORT_OPTIONS.map((option) => {
          const selected = option.value === SORT_OPTIONS[0].value;
          return (
            <button
              key={option.value}
              type="button"
              role="option"
              tabIndex={-1}
              data-sort-value={option.value}
              aria-selected={selected}
              className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
            >
              <span data-sort-label>{option.label}</span>
              <span data-sort-check hidden={!selected} className="inline-flex shrink-0">
                <Check className="size-4 text-brand" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
