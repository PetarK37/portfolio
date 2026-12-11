import { ReactNode } from "react";

interface StickerProps {
  children: ReactNode;
  className?: string;
  tilt?: "left" | "right";
}

// A small rotated pill. Use sparingly: it's the site's "quirk".
function Sticker({ children, className = "", tilt = "left" }: StickerProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-accent px-3 py-1 font-mono text-xs font-medium text-[#111] shadow-[2px_2px_0_var(--color-shadow)] ${
        tilt === "left" ? "-rotate-3" : "rotate-3"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export default Sticker;
