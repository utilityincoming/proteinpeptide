import type { architectureFor } from "./molecular-architecture";

type Architecture = Pick<NonNullable<ReturnType<typeof architectureFor>>, "tracks" | "features">;

const LEFT = 24;
const WIDTH = 252;
const LABEL_GAP = 30;

/** All tracks use one position scale within a schematic, not between molecules. */
export function backboneLayout(architecture: Architecture) {
  const { tracks, features } = architecture;
  const maxLength = Math.max(1, ...tracks.map(track => track.residues.length));
  const x = (position: number) => LEFT + WIDTH * (position - 1) / Math.max(1, maxLength - 1);
  const lanes = tracks.map(() => [] as { start: number; end: number }[][]);
  const arcLane = new Map<number, number>();
  features.forEach((feature, index) => {
    if ((feature.kind !== "bond" && feature.kind !== "ring") || feature.from[0] !== feature.to[0]) return;
    const chain = feature.from[0];
    const start = Math.min(feature.from[1], feature.to[1]);
    const end = Math.max(feature.from[1], feature.to[1]);
    const occupied = lanes[chain];
    let lane = occupied.findIndex(intervals => intervals.every(interval => interval.end < start || interval.start > end));
    if (lane === -1) { lane = occupied.length; occupied.push([]); }
    occupied[lane].push({ start, end });
    arcLane.set(index, lane);
  });
  // Choose readable 1/2/5 × 10^n intervals. Labels never crowd the terminal number.
  const target = (maxLength - 1) / 5;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, target)));
  const step = [1, 2, 5, 10].map(n => n * magnitude).find(n => n >= target) ?? 10 * magnitude;
  let nextTop = 0;
  const rows = tracks.map((track, chain) => {
    const end = track.residues.length;
    const headroom = Math.max(26, 14 + Math.max(0, lanes[chain].length - 1) * 11 + 5,
      features.some(f => f.kind === "conjugate" && f.at[0] === chain) ? 43 : 0);
    const labelY = nextTop + 14;
    const y = labelY + 10 + headroom;
    const ticks = [1];
    if (end > 60) {
      for (let pos = step; pos < end; pos += step) {
        if (x(pos) - x(ticks.at(-1)!) >= LABEL_GAP && x(end) - x(pos) >= LABEL_GAP) ticks.push(pos);
      }
    }
    if (end > 1) ticks.push(end);
    const compact = end > 1 && x(end) - x(1) < LABEL_GAP;
    nextTop = y + 34;
    return { y, labelY, ticks, compact };
  });
  const point = ([chain, residue]: readonly [number, number]) => ({ x: x(residue), y: rows[chain].y });
  const arcTop = (index: number, chain: number) => rows[chain].y - 14 - (arcLane.get(index) ?? 0) * 11;
  return { rows, point, arcTop, height: nextTop };
}
