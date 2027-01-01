"use client";

import { useEffect, useRef, useState } from "react";

export function FinalScore({ running, time, voice }: { running: boolean; time: number; voice: boolean }) {
  const [enabled, toggle] = useState(false);
  const [failed, setFailed] = useState(false);
  const player = useRef<HTMLAudioElement>(null);
  const active = enabled && running;

  useEffect(() => {
    const el = player.current;
    if (!el || !enabled) return;
    el.volume = voice ? .18 : .58;
    if (!running || Math.abs(el.currentTime-time) > .35) el.currentTime = time;
  }, [enabled, time, running, voice]);

  useEffect(() => {
    const el = player.current;
    if (!el || !active) return;
    let cancelled = false;
    el.play().catch(() => {
      if (cancelled) return;
      toggle(false);
      setFailed(true);
    });
    return () => { cancelled = true; el.pause(); };
  }, [active]);

  return <div>
    <label><input type="checkbox" checked={enabled} onChange={e => {
      setFailed(false);
      toggle(e.target.checked);
    }} /> Original score · Afterimage</label>
    {enabled && <audio ref={player} preload="none" src="/cinema/afterimage.m4a" />}
    {failed && <p role="status">The score could not play. <a href="/cinema/afterimage.m4a">Open the recording</a></p>}
  </div>;
}
