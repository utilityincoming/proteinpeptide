import Image from "next/image";
import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { collection, volumeOf } from "@/lib/cinema";
import { archiveEntry } from "@/lib/cinema-archives";
import { pageMetadata } from "@/lib/site";
import { Trail } from "../Exhibition";
import s from "../cinema.module.css";
import a from "./archives.module.css";

export const metadata = pageMetadata("The Molecular Cinema Archives",
  "Download posters, scientific figures, transcripts, viewing guides and citation files for seventeen films across three volumes of Molecular Cinema.",
  "/cinema/archives");
metadata.openGraph.images = metadata.twitter.images = [
  { url: "/cinema/opengraph-image", width: 1200, height: 630, alt: "Molecular Cinema · Volumes I–III" },
];

export default function Archives() {
  return <div className={s.hall}>
    <EditorialJsonLd type="CollectionPage" metadata={metadata} parent={{ name: "Molecular Cinema", path: "/cinema" }}
      parts={collection.map(f => "/cinema/" + f.slug)} />
    <header className={s.wrap}>
      <Trail title="Archives" />
      <small>Volumes I–III · Study collection</small>
      <h1>The Molecular Cinema Archives</h1>
      <p className={s.deck}>Seventeen films for the classroom.</p>
      <p>Take a poster to the print room, bring a figure into a lesson or read a film shot by shot. The SVG prints stay sharp at any size.</p>
      <nav className={a.index} aria-label="Archive index" id="index">
        {collection.map(f => <a key={f.slug} href={"#film-" + f.number}><small>{f.number}</small>{f.title}</a>)}
      </nav>
      <p><Link href="/cinema/cutting-room">The Cutting Room →</Link> · <a download href="/cinema-archives/evidence-collection.txt">All seventeen evidence cards (TXT) ↓</a></p>
      <p><a download href="/cinema-archives/collection.ris">Download both volumes (RIS) ↓</a></p>
      <p><a download href="/cinema-archives/volume-ii.svg">Volume II collector’s poster (SVG) ↓</a></p>
      <p><a download href="/cinema-archives/volume-ii-evidence.txt">Volume II evidence guide and essay (TXT) ↓</a></p>
      <p><a download href="/cinema-archives/volume-ii.ris">Volume II references (RIS) ↓</a></p>
      <a download href="/cinema-archives/volume-i.ris">Download all Volume I references (RIS) ↓</a>
    </header>
    <div className={a.paper}><div className={s.wrap}>
      {collection.map(f => {
        const { plate, base, label, cues, citation, references } = archiveEntry(f);
        const original = f.video.provider === "original";
        return <section key={f.slug} id={"film-" + f.number} className={a.entry} aria-labelledby={f.slug}>
          <div className={a.print}>
            <Image unoptimized src={base + "poster.svg"} width={960} height={1200} alt={"Exhibition poster for " + f.title} />
            <a download href={base + "poster.svg"}>Film {f.number} poster (SVG) ↓</a>
          </div>
          <div>
            <small>Volume {volumeOf(f)} · Film {f.number} · {f.yearLabel} {f.year}</small>
            <h2 id={f.slug}>{f.title}</h2>
            <p><cite>{f.original}</cite> · {f.institution}</p>
            <figure className={a.figure}>
              <Image unoptimized src={base + "figure.svg"} width={960} height={900} alt={plate[1] + " " + plate[2]} />
              <figcaption><h3>{plate[0]}</h3><p>{plate[3]}</p>
                <a download href={base + "figure.svg"}>Download figure (SVG) ↓</a>
              </figcaption>
            </figure>
            <p><a download href={base + "evidence.txt"}>Evidence card (TXT) ↓</a></p>
            {f.study === "fade" && <p><a download href={base + "partners.svg"}>V2 receptor interfaces (SVG) ↓</a></p>}
            {f.study === "silence" && <p><a download href={base + "decay.svg"}>Signal &amp; Silence curves (SVG) ↓</a></p>}
            {f.study === "relay" && <p><a download href={base + "response.svg"}>Cyclic AMP binding sites (SVG) ↓</a></p>}
            {f.study === "letters" && <p><a download href={base + "receptors.svg"}>Receptor comparison (SVG) ↓</a></p>}
            {volumeOf(f) !== "I" && <p><a download href={base + "commentary.txt"}>Director’s commentary (TXT) ↓</a></p>}
            <details>
              <summary>{label}</summary>
              <p>{f.study === "photon" ? "The final reel includes an optional score and narration. Each shot has a visual description." : original ? "The film is silent. Each shot includes a visual description and the optional Projection Room narration." :
                "These viewing notes are by ProteinPeptide. For dialogue or captions, check the original player."}</p>
              {cues.map(c => <div key={c.label}>
                <small>{c.label}</small><p>{c.text}</p>
                {c.narration && <p><strong>Narration</strong> · {c.narration}</p>}
              </div>)}
              <div className={a.links}>
                <a download href={base + "notes.txt"}>{label} (TXT) ↓</a>
                {f.video.provider === "original"
                  ? <a download href={base + "narration.vtt"}>Narration captions (VTT) ↓</a>
                  : <a href={"https://www.youtube.com/watch?v=" + f.video.id}>Original player ↗</a>}
              </div>
            </details>
            <details>
              <summary>Citation, sources and rights</summary>
              <p>{citation}</p>
              <a download href={base + "references.ris"}>Screening notes and web references (RIS) ↓</a>
              <ul>{references.map(ref => <li key={ref.url}><a href={ref.url}>{ref.title}</a></li>)}</ul>
              <p>{f.rights}</p>
            </details>
            <div className={a.links}><Link href={"/cinema/" + f.slug}>Screen film {f.number} →</Link><Link href={"/cinema/classroom#film-" + f.number}>Study guide</Link><a href="#index">Index ↑</a></div>
          </div>
        </section>;
      })}
    </div></div>
  </div>;
}
