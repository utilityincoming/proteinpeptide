import type { ReactNode } from "react";
import { Mark } from "./Mark";

function Bracket({ size, end }: { size: number; end?: boolean }) {
  return (
    <svg aria-hidden="true" width={size / 2} height={size} viewBox="0 0 12 24"
      className={end ? "rotate-180" : undefined} fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round">
      <path d="M5 3H2.5v18H5" />
    </svg>
  );
}

export function Cited({ children, disclaimer = false }: { children: ReactNode; disclaimer?: boolean }) {
  const size = disclaimer ? 14 : 12;
  return (
    <span className={disclaimer ? "bracketed disclaimer text-muted" : "bracketed"}>
      <Bracket size={size} />
      <span>{children}</span>
      <Bracket size={size} end />
    </span>
  );
}

export function EmptyMark() {
  return <Mark size={40} className="shrink-0 text-rule" />;
}
