// Integer landing sites, one tubulin repeat apart. Head A starts behind B.
export const repeatNm = 8.3;
export function landing(step: number, inchworm = false) {
  const swap = inchworm ? 0 : step % 2;
  return { a: step + swap, b: step + 1 - swap, center: step + .5 };
}
