"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import s from "./projection.module.css";

// A non-musical, two-second mechanical loop. Noise through a low-pass filter
// supplies the fan and a short envelope at 24 frames/s supplies the gate.
function projector(context: AudioContext) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const phase = (24 * i / context.sampleRate) % 1;
    samples[i] = (Math.random() * 2 - 1) * (.14 + .8 * Math.exp(-phase * 27));
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.frequency.value = 1150;
  const gain = context.createGain();
  gain.gain.value = 0;
  source.connect(filter).connect(gain).connect(context.destination);
  source.start();
  return gain;
}

export function useProjectorSound() {
  const audio = useRef<AudioContext | null>(null);
  const [bed, setBed] = useState<GainNode | null>(null);
  const [voice, setVoice] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => () => { void audio.current?.close(); }, []);

  const release = useCallback(() => {
    setBed(null);
    const context = audio.current;
    audio.current = null;
    void context?.close();
  }, []);

  async function toggleBed() {
    setNotice("");
    if (bed) return release();
    try {
      const context = new AudioContext();
      audio.current = context;
      await context.resume();
      if (context.state !== "running") throw new Error("Audio unavailable");
      setBed(projector(context));
    } catch {
      void audio.current?.close();
      audio.current = null;
      setNotice("Projector sound is unavailable in this browser.");
    }
  }

  const unavailable = useCallback(() => {
    setVoice(false);
    setCaptions(true);
    setNotice("No narration voice is available. Captions are on.");
  }, []);

  const controls = <fieldset className={s.sound}>
    <legend>Sound and captions for the four original shorts</legend>
    <label><input type="checkbox" checked={bed !== null} onChange={toggleBed} /> Projector sound</label>
    <label><input type="checkbox" checked={voice} onChange={() => {
      setNotice("");
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) unavailable();
      else setVoice(!voice);
    }} /> Narration</label>
    <label><input type="checkbox" checked={captions} onChange={() => setCaptions(!captions)} /> Captions</label>
    {notice && <span role="status">{notice}</span>}
  </fieldset>;

  return { controls, bed, voice, captions, unavailable, release };
}

export type Sound = ReturnType<typeof useProjectorSound>;

export function ShotSound({ sound, line, running }: { sound: Sound; line: string; running: boolean }) {
  const { bed, voice, unavailable } = sound;
  useEffect(() => {
    if (!bed) return;
    const volume = (value: number) => bed.gain.setTargetAtTime(value, bed.context.currentTime, .025);
    volume(running ? (voice ? .11 : .22) : 0);
    return () => { volume(0); };
  }, [bed, running, voice]);

  useEffect(() => {
    if (!running || !voice) return;
    const synth = window.speechSynthesis;
    const cue = new SpeechSynthesisUtterance(line);
    cue.lang = "en-US";
    cue.onerror = unavailable;
    synth.speak(cue);
    return () => {
      cue.onerror = null;
      synth.cancel();
    };
  }, [running, voice, line, unavailable]);
  return null;
}
