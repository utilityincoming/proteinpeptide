import type { ReactNode } from "react";
import { Mark } from "./Mark";

function Bracket({ size, end }: { size: number; end?: boolean }) {
  return (
    <svg aria-hidden="true" width={size / 2} height={size} viewBox="0 0 6 12"
      className={end ? "rotate-180" : undefined} fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round">
      <path d="M4.5 1H2v10h2.5" />
    </svg>
  );
}

export function Cited({ children, disclaimer = false }: { children: ReactNode; disclaimer?: boolean }) {
  const size = disclaimer ? 14 : 12;
  return (
    <span className={disclaimer ? "bracketed text-muted" : "bracketed"}>
      <Bracket size={size} />
      {children}
      <Bracket size={size} end />
    </span>
  );
}

export function EmptyMark() {
  return <Mark size={40} tone="mono" className="shrink-0 text-rule" />;
}
