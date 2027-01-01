import { Pocket } from "../src/app/cinema/AudienceFilm";
import { WavePlate } from "../src/app/cinema/WaveFilm";
import { Trap } from "../src/app/cinema/ForceFilm";
import { Crown } from "../src/app/cinema/RotorFilm";
import { MotorDiagram } from "../src/app/cinema/MotorDiagram";
import { lensFor } from "../src/lib/cinema-cuts";
import { Filmstrip } from "../src/app/cinema/FrameFilm";
import { directorEssay, layers } from "../src/lib/cinema-lens";
import { FadeFilm, Partners } from "../src/app/cinema/FadeFilm";
import { SilenceFilm } from "../src/app/cinema/SilenceFilm";
import { Trace } from "../src/app/cinema/Trace";
import { RelayFilm } from "../src/app/cinema/RelayFilm";
import { LetterFilm } from "../src/app/cinema/LetterFilm";
import { commentaryFor } from "../src/lib/cinema-commentary";
import { Frame } from "../src/app/cinema/the-chemical-conversation/Frame";
import { movements, plateUrl } from "../src/lib/cinema-volume-two";
import { mkdirSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { collection, volumeOf, type ScientificFilm } from "../src/lib/cinema";
import { archiveEntry, timestamp } from "../src/lib/cinema-archives";
import { Poster } from "../src/app/cinema/Poster";
import { ClockFilm } from "../src/app/cinema/ClockPrint";
import { InsulinFilm } from "../src/app/cinema/InsulinPrint";
import { receptorPrint } from "../src/app/cinema/ReceptorPrint";
import { defensePrint } from "../src/app/cinema/DefensePrint";

const inks = {
  photon: "#ffc371", wave: "#65f3db", force: "#ff9c9c", rotor: "#ffce62", motor: "#68ebe6", frame: "#ffcd80", fade: "#c6abff", silence: "#ccdce9", relay: "#ffbd56", letters: "#70e1cc", conversation: "#ffad78", translation: "#efbc79", folding: "#82dbd6", recognition: "#ff927f",
  defense: "#ff9299", clock: "#bdd7fa", insulin: "#f7bf63",
};

function Diagram({ study }: Pick<ScientificFilm, "study">) {
  switch (study) {
    case "photon": return <Pocket light={0} />;
    case "wave": return <WavePlate linked phase={.25} />;
    case "force": return <Trap fixed pull={1} />;
    case "rotor": return <g transform="translate(480 270)"><Crown angle={120} /></g>;
    case "motor": return <MotorDiagram step={1} />;
    case "frame": return <Filmstrip heading="OBSERVED / INFERRED / ILLUSTRATED" />;
    case "fade": return <FadeFilm index={1} fraction={.3} />;
    case "silence": return <SilenceFilm index={1} fraction={.7} />;
    case "relay": return <RelayFilm index={1} fraction={.85} />;
    case "letters": return <LetterFilm index={1} fraction={1} />;
    case "clock": return <ClockFilm index={1} fraction={0} />;
    case "insulin": return <InsulinFilm index={1} progress={0} />;
    case "recognition": return <>{receptorPrint}
      <path d="M407 85H240M351 273H240M560 395H664" stroke="white" strokeWidth="2" />
      <g fontSize="27" fill="white"><text x="124" y="94">GLP-1</text>
        <text x="92" y="282">Receptor</text><text x="680" y="404">G protein</text></g>
    </>;
    case "defense": return <>{defensePrint}
      <g fontSize="29" fill="white"><text x="72" y="70">LL-37</text><text x="610" y="496">Lipid bilayer</text></g>
    </>;
    case "conversation": return <Frame index={1} fraction={1} />;
    case "translation": return <g textAnchor="middle">
      {["AUG","UAC"].map((row,i) => <g key={row} transform={"translate(0 " + (180+i*180) + ")"}
        fill={i ? "#82dbd6" : inks.translation} fontSize="44">
        <text x="140" y="14" fontSize="30">{i ? "tRNA" : "mRNA"}</text>
        <text x="265" y="14">{i ? "3′" : "5′"}</text><text x="695" y="14">{i ? "5′" : "3′"}</text>
        <text x="820" y="10" fontSize="28">{i ? "anticodon" : "codon"}</text>
        {Array.from(row, (letter,j) => <g key={letter} transform={"translate(" + (360+120*j) + " 0)"}>
          {!i && <path d="M0 52V128" stroke="#fff" strokeDasharray="6 6" strokeWidth="3" />}
          <rect x="-46" y="-46" width="92" height="92" /><text fill="#171a17" y="16">{letter}</text>
        </g>)}
      </g>)}
    </g>;
    case "folding": return <g textAnchor="middle" fill={inks.folding}>
      {Array.from({ length: 35 }, (_, i) => {
        const core = [6,10,17].includes(i+1);
        return <g key={i} transform={"translate(" + (72+i*24) + " 336)"}>
          <circle r={core ? 11 : 6} fill={core ? "#efbc79" : "#82dbd6"} />
          {(core || i===0 || i===34) && <text y="58" fontSize="28">{core && "F"}{i+1}</text>}
        </g>;
      })}
      <path d="M192 316Q240 134 288 316Q372 50 456 316M192 316Q324 -126 456 316" fill="none" stroke="#efbc79" strokeWidth="4"/>
    </g>;
  }
}

function print(f: ScientificFilm, poster: boolean) {
  const { plate, url } = archiveEntry(f);
  const height = poster ? 1200 : 900;
  const ink = poster ? inks[f.study] : "#171a17";
  return renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width="960" height={height}
    viewBox={"0 0 960 " + height} fontFamily="Arial, sans-serif" fill={ink} role="img">
    <title>{poster ? f.title : plate[0]}</title><desc>{poster ? f.subtitle : plate.slice(1).join(" ")}</desc>
    <rect width="960" height={height} fill={poster ? "#171a17" : "#faf6e9"} />
    <text x="42" y="54" fontSize="22" letterSpacing="3">MOLECULAR CINEMA   /   VOL. {volumeOf(f)}</text>
    <text x="918" y="54" fontSize="22" textAnchor="end">{poster ? "FILM" : "SCHEMATIC"}   /   {f.number}</text>
    <path d="M42 79H918" stroke={ink} />
    {poster ? <>
      <text x="38" y="212" fontSize={f.study === "conversation" ? 59 : 68} fontWeight="bold" letterSpacing="-2" fill="#fff8e5">{f.title}</text>
      <text x="42" y="275" fontSize="27">{f.subtitle}</text>
      <g transform="translate(0 350)" color="#191e19" fill="black"><Poster study={f.study} /></g>
      <text x="42" y="1008" fontSize="32">{f.institution} · {f.yearLabel} {f.year}</text>
      <path d="M42 1090H918" stroke={ink} />
    </> : <>
      <text x="42" y="139" fontSize="43" fontWeight="bold">{plate[0]}</text>
      <svg y="166" width="960" height="540" viewBox="0 0 960 540" fill="black">
        <rect width="960" height="540" fill="#171a17" /><Diagram study={f.study} />
      </svg>
      {plate.slice(1).map((line,i) => <text key={line} x="42" y={753+35*i} fontSize={i===2 ? 19 : 22}>{line}</text>)}
    </>}
    <text x="42" y={height-34} fontSize="20">ProteinPeptide   /   {url}</text>
  </svg>);
}

type WebReference = { title: string; year?: string };

function ris(records: Map<string, WebReference>) {
  return Array.from(records, ([url, { title, year }]) => [
    "TY  - ELEC", "TI  - " + title,
    ...(year ? ["PY  - " + year, "AU  - ProteinPeptide"] : []),
    "UR  - " + url, "ER  - ", "",
  ].join("\r\n")).join("\r\n");
}

mkdirSync("public/cinema-archives", { recursive: true });
const cards: string[] = [];
const second = new Map<string, WebReference>();
const volume = new Map<string, WebReference>();
const all = new Map<string, WebReference>();
for (const f of collection) {
  const { base, cues, label, citation, url, references } = archiveEntry(f);
  const save = (name: string, content: string) => writeFileSync("public" + base + name, content);
  const card = lensFor(f);
  const text = [citation, card.question, "Schematic study · " + card.subject,
    ...card.views.map(view => [
      view.name.toUpperCase(), view.note, view.question,
      ...view.sources.map(([name, href]) => name + " · " + new URL(href, url).href),
    ].filter(Boolean).join("\n")),
    "Try the diagram · " + url + "#lens", ...f.limitations,
  ].join("\n\n") + "\n";
  cards.push(text);
  save("evidence.txt", text);
  save("poster.svg", print(f, true));
  save("figure.svg", print(f, false));
  const records = new Map<string, WebReference>();
  records.set(url, {
    title: f.title + " · Molecular Cinema, Film " + f.number + " [screening notes]",
    year: f.published.slice(0, 4),
  });
  for (const ref of references) records.set(ref.url, ref);
  records.forEach((record, link) => {
    all.set(link, record);
    if (volumeOf(f) === "I") volume.set(link, record);
    else if (volumeOf(f) === "II") second.set(link, record);
  });
  if (volumeOf(f) !== "I" && f.study !== "conversation") {
    const track = commentaryFor(f);
    save("commentary.txt", [f.title + " · Director’s commentary", ...track.moments.map((m,i) =>
      cues[i].label + " · " + m.title + "\n" + m.direction + "\n" + m.note + "\n" + m.source), citation, f.rights].join("\n\n") + "\n");
  }
  if (f.study === "fade") {
    save("partners.svg", renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width="960" height="690" viewBox="0 0 960 690" fontFamily="Arial, sans-serif">
      <title>Vasopressin and V2 · Two interfaces</title>
      <desc>Gs contacts V2 on the left. On the right, β-arrestin 1 contacts the receptor and its phosphorylated tail. Both partners face the cytoplasm.</desc>
      <rect width="960" height="690" fill="#faf6e9" />
      <Partners />
      <text x="42" y="585" fontSize="23">011 · After the Fade / Two views of V2</text>
      <text x="42" y="624" fontSize="21">Separate experiments. These schematics cannot establish a sequence of events.</text>
      <text x="42" y="662" fontSize="18">{url}</text>
    </svg>));
  }
  if (f.study === "silence") {
    save("decay.svg", renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width="660" height="450" viewBox="0 0 660 450" fontFamily="Arial, sans-serif">
      <title>Signal &amp; Silence · Relative cyclic AMP</title>
      <desc>Production stops halfway through. The amber curve has twice the first-order clearance rate of the dashed silver curve.</desc>
      <rect width="660" height="450" fill="#faf6e9" />
      <Trace input={3} rate={2} />
      <text x="22" y="316" fontSize="21">009 + 010 · Relative cyclic AMP</text>
      <text x="22" y="348" fontSize="16">Production falls from 3 to 0 at the cut. Each film lasts one model unit.</text>
      <text x="22" y="376" fontSize="16">First-order clearance · Amber 2, dashed silver 1. Illustrative values.</text>
      <text x="22" y="422" fontSize="15">{url}</text>
    </svg>));
  }
  if (f.study === "letters" || f.study === "relay") {
    const response = f.study === "relay";
    save(response ? "response.svg" : "receptors.svg", renderToStaticMarkup(<svg xmlns="http://www.w3.org/2000/svg" width="960" height="690" viewBox="0 0 960 690" fontFamily="sans-serif">
      <title>{response ? "Two sites for cyclic AMP" : "Two bound complexes"}</title><desc>{f.annotations[2].text}</desc>
      <rect width="960" height="690" fill="#faf6e9" />
      {response ? <RelayFilm index={2} fraction={1} /> : <LetterFilm index={2} fraction={1} />}
      <text x="42" y="585" fontSize="23">{response ? "009 · The Second Messenger / 1RGS" : "008 · Two Letters Apart / 7RYC (left) and 7KH0 (right)"}</text>
      <text x="42" y="624" fontSize="21">{response ? "Two cAMP sites on one regulatory fragment. The catalytic subunit is absent." : "These schematic views show binding partners. They cannot rank affinity."}</text>
      <text x="42" y="662" fontSize="18">{url}</text>
    </svg>));
  }
  if (f.study === "conversation") {
    save("commentary.txt", [f.title + " · Director’s commentary", ...movements.map((m,i) =>
      cues[i].label + " · " + m.title + "\n" + m.commentary + "\n" + m.source), citation, f.rights].join("\n\n") + "\n");
  }
  save("references.ris", ris(records));
  save("notes.txt", [f.title + " · " + label, f.original, ...cues.map(c => c.label + "\n" + c.text +
    (c.narration ? "\nOptional narration — " + c.narration : "")), citation, f.rights].join("\n\n") + "\n");
  const video = f.video;
  if (video.provider === "original") {
    save("narration.vtt", "WEBVTT\n\n" + cues.map((c,i) => "00:" + c.label + ".000 --> 00:" +
      timestamp(f.annotations[i+1]?.seconds ?? video.duration) + ".000\n" + c.narration + "\n").join("\n"));
  }
}
writeFileSync("public/cinema-archives/evidence-collection.txt", cards.join("\n────────────────────\n\n"));

const program = collection.filter(f => volumeOf(f) === "II");
writeFileSync("public/cinema-archives/volume-ii.ris", ris(second));
writeFileSync("public/cinema-archives/volume-ii-evidence.txt", [
  "ProteinPeptide (2026) · Molecular Cinema · Volume II",
  "The Invisible Conversation / Evidence guide",
  "Choose a scene. Describe what the experiment measured, what you infer and what the illustrator supplied.",
  ...layers.map(l => [l.name.toUpperCase(), l.note, l.question, ...l.sources.map(([name,url]) =>
    name + " · " + (url.startsWith("/") ? "https://proteinpeptide.com" : "") + url)].join("\n")),
  ...program.map(f => [
    f.number + " / " + f.title, archiveEntry(f).url,
    ...f.structures.map(m => m.stage + " · https://www.rcsb.org/structure/" + m.id + "\n" + m.evidence),
    ...f.limitations, ...f.sources.map(s => s.title + " · " + s.url),
  ].join("\n")),
  "Director’s essay / One second earlier", ...directorEssay,
].join("\n\n") + "\n");

const printII = <svg xmlns="http://www.w3.org/2000/svg" width="960" height="1280" viewBox="0 0 960 1280"
  fill="#fff1d6" fontFamily="Arial, sans-serif">
  <title>The Invisible Conversation · Volume II</title>
  <desc>Six concentric paths trace the collection from a copper hormone to an amber point of light. Films 007 through 012.</desc>
  <rect width="960" height="1280" fill="#091321" />
  <text x="52" y="72" letterSpacing="5" fontSize="25">MOLECULAR CINEMA</text>
  <text x="905" y="72" textAnchor="end" fontSize="25">VOL. II</text>
  <path d="M52 101H908M52 937H908" stroke="#809caf" strokeWidth="2" />
  <text x="47" y="202" fontSize="104" letterSpacing="-5" fontWeight="bold">The Invisible</text>
  <text x="47" y="306" fontSize="104" letterSpacing="-5" fontWeight="bold">Conversation</text>
  <g transform="translate(480 626)">
    {program.map((f,i) => <g key={f.slug} transform={`rotate(${-120+51*i})`} stroke={inks[f.study]}>
      <circle r={79+41*i} fill="none" strokeWidth="5" strokeDasharray={i===5 ? "7 9" : (79+41*i)*5.5 + " 2000"} />
      <circle cx={79+41*i} r="17" fill={inks[f.study]} />
    </g>)}
    <path d="M-31 18V-18L0 -36L31 -18V18L0 36Z M31 -18L54 -34L66 -30" fill="none" stroke="#ffa477" strokeWidth="8" />
  </g>
  {program.map((f,i) => <g key={f.slug} transform={`translate(${52+440*Math.floor(i/3)} ${1005+58*(i%3)})`}>
    <text fontFamily="monospace" fontSize="25" fill={inks[f.study]}>{f.number}</text>
    <text x="68" fontSize="26">{f.title}</text>
  </g>)}
  <text x="52" y="1220" fontSize="23" letterSpacing="3">PROTEINPEPTIDE.COM / CINEMA</text>
</svg>;
writeFileSync("public/cinema-archives/volume-ii.svg", renderToStaticMarkup(printII));

writeFileSync("public/cinema-archives/volume-i.ris", ris(volume));
writeFileSync("public/cinema-archives/collection.ris", ris(all));

// Keep Volume II teaching plates separate from the Volume I citation collection.
movements.forEach((_, index) => {
  const figure = <Frame index={index} fraction={index === 0 ? .62 : index === 1 ? 1 : .8} plate />;
  writeFileSync("public" + plateUrl(index), renderToStaticMarkup(figure));
});
