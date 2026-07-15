import Image from "next/image";
import { Camera } from "lucide-react";

type PhotoSlotProps = {
  id: string;
  label: string;
  src?: string;
  className?: string;
  aspect?: string;
  /** When false, renders an empty reserved media plane (useful for hero backgrounds). */
  showLabel?: boolean;
  /** Compact label for tight mobile cards */
  compact?: boolean;
  priority?: boolean;
  sizes?: string;
};

/** Site photo — uses `src` when provided, otherwise shows a labelled placeholder. */
export function PhotoSlot({
  id,
  label,
  src,
  className = "",
  aspect = "aspect-[4/3]",
  showLabel = true,
  compact = false,
  priority = false,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: PhotoSlotProps) {
  if (src) {
    return (
      <div
        data-photo-slot={id}
        className={`relative overflow-hidden bg-[var(--surface-muted)] ${aspect} ${className}`}
      >
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      data-photo-slot={id}
      className={`photo-slot relative overflow-hidden bg-[var(--surface-muted)] ${aspect} ${className}`}
      role="img"
      aria-label={label}
    >
      {showLabel && compact && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-2 text-center sm:gap-2 sm:p-4">
          <span className="flex size-8 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] sm:size-10">
            <Camera className="size-3.5 sm:size-5" aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:text-xs">
            Photo
          </span>
          <span className="hidden max-w-[16rem] text-sm text-[var(--ink-soft)] sm:block">
            {label}
          </span>
          <span className="hidden font-mono text-[10px] text-[var(--ink-faint)] sm:inline">
            {id}
          </span>
        </div>
      )}

      {showLabel && !compact && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center sm:gap-2.5 sm:p-4">
          <span className="flex size-9 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] sm:size-10">
            <Camera className="size-4 sm:size-5" aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:text-xs">
            Photo slot
          </span>
          <span className="max-w-[16rem] text-xs text-[var(--ink-soft)] sm:text-sm">
            {label}
          </span>
          <span className="hidden font-mono text-[10px] text-[var(--ink-faint)] sm:inline">
            {id}
          </span>
        </div>
      )}
    </div>
  );
}
