"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./volume.module.css";

export function ScreeningRoom({ title, children }: { title: string; children: ReactNode }) {
  const room = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<"inline" | "native" | "window">("inline");
  const expanded = mode !== "inline";

  useEffect(() => {
    const node = room.current;
    function sync() {
      if (node && document.fullscreenElement === node) setMode("native");
      else if (!document.fullscreenElement && node?.isConnected) {
        setMode(prev => prev === "native" ? "inline" : prev);
      }
    }
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const button = toggle.current;
    const hidden: HTMLElement[] = [];
    // A browser may decline native fullscreen, especially in an embedded window.
    // Keep the same player mounted and isolate it from the rest of the document.
    const root = document.documentElement;
    const overflow = root.style.overflow;
    if (mode === "window") {
      root.style.overflow = "hidden";
      let el: HTMLElement | null = room.current;
      while (el && el !== document.body) {
        for (const sibling of Array.from(el.parentElement?.children ?? [])) {
          if (sibling !== el && sibling instanceof HTMLElement && !sibling.inert) {
            sibling.inert = true;
            hidden.push(sibling);
          }
        }
        el = el.parentElement;
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (mode === "window") setMode("inline");
      else if (document.fullscreenElement === room.current) void document.exitFullscreen();
    }
    document.addEventListener("keydown", escape);
    button?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", escape);
      hidden.forEach(el => { el.inert = false; });
      if (mode === "window") root.style.overflow = overflow;
      if (button?.isConnected) button.focus({ preventScroll: true });
    };
  }, [expanded, mode]);

  async function switchMode() {
    if (mode === "window") return setMode("inline");
    if (mode === "native") {
      if (document.fullscreenElement) await document.exitFullscreen();
      return;
    }
    const node = room.current;
    if (!node) return;
    if (document.fullscreenEnabled && node.requestFullscreen) {
      try {
        await node.requestFullscreen();
        return;
      } catch {
        // Continue with the viewport-sized presentation.
      }
    }
    setMode("window");
  }

  return <div ref={room} className={s.room} data-mode={mode}
    role={expanded ? "dialog" : "group"} aria-modal={expanded || undefined} aria-label={title}>
    <div className={s.toolbar}>
      <span>{title}</span>
      <button ref={toggle} type="button" onClick={switchMode}>
        {expanded ? "Exit full screen" : "Full screen"}
      </button>
    </div>
    <div className={s.stage}>{children}</div>
  </div>;
}
