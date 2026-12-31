"use client";

import { useEffect, useRef, useState } from "react";
import { Commentary, type CommentaryOptions } from "./Commentary";
import s from "./cinema.module.css";

type Player = { playVideo(): void; pauseVideo(): void; getCurrentTime(): number; getDuration(): number; seekTo(t: number, allow: boolean): void; destroy(): void };
type Api = { Player: new (element: HTMLIFrameElement, options: {
  events: {
    onReady(event: { target: Player }): void;
    onStateChange(event: { data: number }): void;
    onError(): void;
    onAutoplayBlocked(): void;
  };
}) => Player };

let loading: Promise<Api> | undefined;
function loadPlayer() {
  const host = window as Window & { YT?: Api; onYouTubeIframeAPIReady?: () => void };
  if (host.YT?.Player) return Promise.resolve(host.YT);
  if (!loading) loading = new Promise<Api>((resolve, reject) => {
    const script = document.createElement("script");
    const previous = host.onYouTubeIframeAPIReady;
    const fail = () => {
      clearTimeout(timeout);
      host.onYouTubeIframeAPIReady = previous;
      script.remove();
      loading = undefined;
      reject(new Error("Archive player unavailable"));
    };
    const timeout = window.setTimeout(fail, 12000);
    host.onYouTubeIframeAPIReady = () => {
      if (!host.YT?.Player) return fail();
      clearTimeout(timeout);
      host.onYouTubeIframeAPIReady = previous;
      resolve(host.YT);
      previous?.();
    };
    script.onerror = fail;
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });
  return loading;
}

export function ArchiveScreen({ id, title, advance, commentary, start = 0, close }: {
  id: string; title: string; advance?: () => void; commentary: CommentaryOptions; start?: number; close?: () => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const handle = useRef<Player | null>(null);
  const [time, setTime] = useState(start);
  const [duration, setDuration] = useState(0);
  const [manual, setManual] = useState(0);
  const [ready, setReady] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [notice, setNotice] = useState("Connecting to YouTube…");
  const { track, enabled } = commentary;

  useEffect(() => {
    const node = mount.current;
    if (!node) return;
    let active = true;
    let player: Player | undefined;
    function failed() {
      if (!active) return;
      setReady(false);
      setNotice("Archive controls unavailable. Try the player or open the source.");
    }
    const timeout = window.setTimeout(failed, 18000);
    // The plain embed still works if the optional JavaScript API is blocked.
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.allow = "autoplay; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const url = new URL("https://www.youtube-nocookie.com/embed/" + id);
    url.search = new URLSearchParams({
      autoplay: "0", controls: "1", start: String(start), enablejsapi: "1",
      origin: location.origin, playsinline: "1", cc_load_policy: "1",
    }).toString();
    frame.src = url.href;
    node.appendChild(frame);
    if (!advance) frame.focus();
    loadPlayer().then(api => {
      if (!active) return;
      player = new api.Player(frame, { events: {
        onReady({target}) {
          if (!active) return;
          clearTimeout(timeout);
          handle.current = target;
          setReady(true);
          setNotice("Use the player for sound and available captions.");
          if (advance) target.playVideo();
        },
        onAutoplayBlocked() {
          if (active) setNotice("Press play inside the archive player to continue.");
        },
        onStateChange({data}) {
          if (!active) return;
          if (data === 0) advance?.();
          if (data === 2 || data === 1 || data === 0) setFrozen(data !== 1);
        },
        onError: failed,
      } });
    }).catch(failed);
    return () => {
      active = false;
      clearTimeout(timeout);
      handle.current = null;
      player?.destroy();
      node.replaceChildren();
    };
  }, [id, title, advance, start]);

  useEffect(() => {
    if (!enabled || !ready) return;
    function sync() {
      const player = handle.current;
      if (!player) return;
      setTime(player.getCurrentTime() || 0);
      setDuration(player.getDuration() || 0);
    }
    const timer = window.setInterval(sync, 250);
    return () => clearInterval(timer);
  }, [enabled, ready]);

  const scale = track.relative ? duration : 1;
  const available = ready && scale > 0;
  const index = !available ? manual : track.moments.reduce((n, cue, i) => scale && time >= cue.at * scale ? i : n, 0);
  function freeze(at?: number) {
    const player = handle.current;
    if (!player) return;
    player.pauseVideo();
    if (at !== undefined) {
      player.seekTo(at, true);
      player.pauseVideo();
    }
    setTime(at ?? player.getCurrentTime());
  }

  return <>
    <div ref={mount} className={s.screen} />
    <div className={s.controls}>
      <span role="status">{notice}</span>
      <a href={"https://www.youtube.com/watch?v=" + id}>Watch on YouTube ↗</a>
      {close && <button type="button" onClick={close}>Close player</button>}
    </div>
    <Commentary options={commentary} available={available}
      time={time} index={index} frozen={frozen}
      pause={() => freeze()} resume={() => handle.current?.playVideo()}
      jump={i => available ? freeze(track.moments[i].at * scale) : setManual(i)} />
  </>;
}
