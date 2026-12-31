import { lensFor } from "@/lib/cinema-cuts";
import { EvidenceLens } from "../EvidenceLens";
import { conversation } from "@/lib/cinema";
import { ScreeningOrder, ContinueScreening } from "../ScreeningLinks";
import Link from "next/link";
import Image from "next/image";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { pageMetadata } from "@/lib/site";
import { movements, plateUrl, shotSeconds, volumeTwo } from "@/lib/cinema-volume-two";
import { Check } from "../classroom/Controls";
import { Trail } from "../Exhibition";
import { Screen } from "./Screen";
import hall from "../cinema.module.css";
import s from "./conversation.module.css";

const { film, title } = volumeTwo;
export const metadata = pageMetadata(conversation.metaTitle, conversation.description, film.path);
metadata.openGraph.images = metadata.twitter.images = [
  { url: film.path + "/opengraph-image", width: 1200, height: 630, alt: film.title },
];

export default function Conversation() {
  return <article className={hall.hall + " " + s.night}>
    <EditorialJsonLd type="Article" metadata={metadata} parent={{ name: "Molecular Cinema", path: "/cinema" }} citation={movements[1].source} />
    <div className={hall.wrap}>
      <Trail title={film.title} />
      <small>Volume II · {title} / Film {film.number}</small>
      <h1>{film.title}</h1>
      <p className={hall.deck}>{film.subtitle}</p>
      <p className={hall.intro}>{conversation.introduction}</p>
      <nav className={s.links} aria-label="Film sections">
        <a href="#screen">Screening · 30 s</a><a href="#coordinates">Evidence and transcript</a>
        <a href="#lens">Evidence Lens</a>
        <a href="#study">Study guide</a>
      </nav>
      <Screen />
      <ScreeningOrder film={conversation} />
      <p>Original silent film · ProteinPeptide · 2026. The drawings simplify scale, timing and molecular shape. Each cut changes the viewpoint.</p>
      <section id="coordinates" className={s.evidence}>
        <small>Film notes / Descriptive transcript</small>
        <h2>Three changes of scale</h2>
        {movements.map((m,i) => <figure id={"plate-" + (i+1)} className={s.plate} key={m.title}>
          <div>
            <Image unoptimized src={plateUrl(i)} alt={m.drawing} width={960} height={680} />
            <a href={plateUrl(i)} download>Download plate 0{i+1} (SVG) ↓</a>
          </div>
          <figcaption id={i ? "model-" + conversation.structures[i-1].id : undefined} className="scroll-mt-32">
            <small>00:{String(i*shotSeconds).padStart(2,"0")} · Movement 0{i+1}</small>
            <h3>{m.title}</h3>
            <p>{m.caption}</p>
            <p>{m.evidence}</p>
            <a href={m.source}>{m.credit} ↗</a>
            {i > 0 && <div><a href={"https://www.rcsb.org/3d-view/" + conversation.structures[i-1].id}>Rotate in 3D ↗</a></div>}
            <details><summary>Director’s note</summary><p>{m.commentary}</p></details>
          </figcaption>
        </figure>)}
        <p>Between the second and third shots, Gs activates adenylyl cyclase, which makes cyclic AMP. This signaling pathway helps bring more aquaporin-2 to the tubule-facing surface. Water follows an osmotic gradient.</p>
        <a href="https://www.ncbi.nlm.nih.gov/books/NBK526069/">Further reading · Physiology, Vasopressin</a>
        <nav className={s.links} aria-label="Explore the evidence">
          <Link href="/molecular-atlas#cinema-strip">Atlas structure index</Link>
          <Link href="/glossary#disulfide-bridge">Disulfide bridge</Link>
          <Link href="/cinema/archives#film-007">Transcript, commentary and citations</Link>
        </nav>
      </section>
      <EvidenceLens card={lensFor(conversation)} />
      <section className={s.study} id="study">
        <small>Classroom · Film 007</small>
        <h2>Follow the water</h2>
        <p><strong>Objective.</strong> Distinguish a circulating hormone, a second messenger and the molecule that moves through a channel.</p>
        <h3>Before the screening</h3>
        <p>Does vasopressin have to enter the kidney cell to change the movement of water?</p>
        <h3>Pause and sketch</h3>
        <ol>{movements.map(m => <li key={m.title}>{m.question}</li>)}</ol>
        <h3>After the screening</h3>
        <Check question="What does the cell move to its tubule-facing surface in the final shot?"
          choices={["The V2 receptor", "Aquaporin-2 channels"]} correct={1}
          why="Vasopressin binds V2 on the blood side. The resulting signal increases the number of water channels on the tubule side." />
        <details><summary>Educator key · Discuss the cuts</summary>
          <p>The first cut skips transport through the circulation. V2 spans the membrane and couples the outside signal to Gs. The last cut switches sides of the cell. Water crosses through aquaporin-2, while the hormone acts outside and cyclic AMP relays the signal inside.</p>
        </details>
        <Link href="/cinema/classroom#signals">Compare with GLP-1 recognition in Film 003 →</Link>
      </section>
      <p><Link href="/cinema/the-second-messenger#screen">Film 009 · Follow the signal from Gs to protein kinase A →</Link></p>
      <p><Link href="/cinema/two-letters-apart#compare">Film 008 · Compare vasopressin with oxytocin →</Link></p>
      <ContinueScreening film={conversation} />
      <nav className={s.links} aria-label="Collection"><Link href="/cinema">← Molecular Cinema</Link><Link href="/cinema#volume-one">Volume I · Six films</Link></nav>
    </div>
  </article>;
}
