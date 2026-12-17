import type { CSSProperties } from "react";

// A designed cover used when a project or article has no picture yet: the title in display type on the brand gradient.
const bg: CSSProperties = {
  background:
    "radial-gradient(120% 90% at 85% 0%, rgba(6,94,254,.30), transparent 55%), radial-gradient(80% 70% at 0% 100%, rgba(232,180,36,.14), transparent 60%), #0e121a",
};

export function TitleCover({ title, eyebrow, ratio = "aspect-[16/10]", large = false, className = "" }: { title: string; eyebrow?: string; ratio?: string; large?: boolean; className?: string }) {
  return (
    <div className={`grid ${ratio} place-items-center overflow-hidden p-6 text-center ${className}`} style={bg} role={large ? "img" : undefined} aria-label={large ? title : undefined} aria-hidden={large ? undefined : true}>
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>}
        <p className={`${eyebrow ? "mt-3 " : ""}font-display font-extrabold tracking-tight text-white ${large ? "text-4xl sm:text-6xl" : "text-3xl"}`}>{title}</p>
      </div>
    </div>
  );
}
