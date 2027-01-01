import { Filmstrip } from "./FrameFilm";
import { RotorFilm } from "./RotorFilm";
import { ForceFilm } from "./ForceFilm";
import { WaveFilm } from "./WaveFilm";
import { AudiencePrint } from "./AudienceFilm";
import { MotorFilm } from "./MotorFilm";
import { FadeFilm } from "./FadeFilm";
import { SilenceFilm } from "./SilenceFilm";
import { RelayFilm } from "./RelayFilm";
import { LetterFilm } from "./LetterFilm";
import { insulinPrint } from "./InsulinPrint";
import { clockPrint } from "./ClockPrint";
import { defensePrint } from "./DefensePrint";
import { receptorPrint } from "./ReceptorPrint";
import { CinemaPrint } from "@/components/CinemaPrint";
import { Frame } from "./the-chemical-conversation/Frame";
import type { ScientificFilm } from "@/lib/cinema";

// Original print study. Three offset bands of ink suggest a helix bundle.
export function Poster({ study }: Pick<ScientificFilm, "study">) {
  if (study === "photon") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <AudiencePrint />
  </svg>;
  if (study === "wave") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <WaveFilm index={2} fraction={.875} />
  </svg>;
  if (study === "force") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <ForceFilm index={0} fraction={1} />
  </svg>;
  if (study === "rotor") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <RotorFilm index={1} fraction={.67} />
  </svg>;
  if (study === "motor") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <MotorFilm index={2} fraction={1} />
  </svg>;
  if (study === "frame") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <Filmstrip />
  </svg>;
  if (study === "fade" || study === "silence" || study === "relay") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    {study === "fade" ? <FadeFilm index={2} fraction={.5} /> :
      study === "silence" ? <SilenceFilm index={1} fraction={.7} /> : <RelayFilm index={1} fraction={.96} />}
  </svg>;
  if (study === "letters") return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <LetterFilm index={0} fraction={1} />
  </svg>;
  if (study === "conversation") return <Frame index={1} fraction={1} />;
  if (study === "translation") return <CinemaPrint />;
  if (study !== "folding") {
    const prints = { recognition: receptorPrint, defense: defensePrint, clock: clockPrint, insulin: insulinPrint };
    return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">{prints[study]}</svg>;
  }
  return <svg viewBox="0 0 960 540" width="960" height="540" aria-hidden="true" className="block h-auto w-full">
    <rect width="960" height="540" fill="#101f29" />
    {[15,927].map(x => <g key={x}>
      {Array.from({ length: 15 }, (_, i) => <rect key={i} x={x} y={7+i*36} width="18" height="22" rx="3" fill="#8ba8a8" />)}
    </g>)}
    <g fill="none" strokeWidth="2.5">
      {[["#7ad9d3", "M52 443 C320 450 70 10 312 40 S464 509 697 479 Q868 457 906 167"],
        ["#ecae71", "M52 294 C193 25 313 38 371 241 S570 571 642 295 Q740 19 906 92"],
        ["#e5e6d6", "M52 85 C377 52 188 502 409 477 S501 22 721 59 Q866 89 906 384"]].map(([ink, path]) =>
        <g key={ink} stroke={ink}>
          {Array.from({ length: 19 }, (_,i) => <path key={i} d={path}
            transform={`rotate(${(i-9)*1.2} 480 270) translate(0 ${(i-9)*2})`} />)}
        </g>)}
    </g>
  </svg>;
}
