"use client";

import { useEffect, useRef, useState } from "react";
import s from "./cinema.module.css";

type Player = { playVideo(): void; destroy(): void };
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

export function ArchiveScreen({ id, title, advance }: { id: string; title: string; advance: () => void }) {
  const mount = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState("Connecting to YouTube…");
  useEffect(() => {
    const node = mount.current;
    if (!node) return;
    let active = true;
    let player: Player | undefined;
    function failed() {
      if (active) setNotice("The archive player is unavailable. Open the source or select the next film.");
    }
    const timeout = window.setTimeout(failed, 18000);
    loadPlayer().then(api => {
      if (!active) return;
      const frame = document.createElement("iframe");
      frame.title = title;
      frame.allow = "autoplay; fullscreen";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      const url = new URL("https://www.youtube-nocookie.com/embed/" + id);
      url.search = new URLSearchParams({ enablejsapi: "1", origin: location.origin, playsinline: "1", cc_load_policy: "1" }).toString();
      frame.src = url.href;
      node.appendChild(frame);
      player = new api.Player(frame, { events: {
        onReady({target}) {
          if (!active) return;
          clearTimeout(timeout);
          setNotice("Use the player for sound and available captions.");
          target.playVideo();
        },
        onAutoplayBlocked() {
          if (active) setNotice("Press play inside the archive player to continue.");
        },
        onStateChange({data}) {
          if (active && data === 0) advance();
        },
        onError: failed,
      } });
    }).catch(failed);
    return () => {
      active = false;
      clearTimeout(timeout);
      player?.destroy();
      node.replaceChildren();
    };
  }, [id, title, advance]);
  return <>
    <div ref={mount} className={s.screen} />
    <div className={s.controls}>
      <span role="status">{notice}</span>
      <a href={"https://www.youtube.com/watch?v=" + id}>Watch on YouTube ↗</a>
    </div>
  </>;
}
