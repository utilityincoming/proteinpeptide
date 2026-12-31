import { commentaryFor } from "@/lib/cinema-commentary";
import { ScreeningRoom } from "../ScreeningRoom";
import { SilentFilm } from "../SilentFilm";
import { FoldStudy } from "../FoldStudy";
import { Poster } from "../Poster";
import { TranslationPlate } from "../TranslationPlate";
import Link from "next/link";
import { notFound } from "next/navigation";
import { films } from "@/lib/cinema";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { ScientificVideo } from "@/components/ScientificVideo";
import { cinemaMeta, Trail } from "../Exhibition";
import s from "../cinema.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => films.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function entry({ params }: Props) {
  const { slug } = await params;
  return films.find(f => f.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return cinemaMeta(await entry(props));
}

export default async function Screening(props: Props) {
  const f = await entry(props);
  const folding = f.study === "folding";
  const original = f.video.provider === "original";
  const [castTitle, atlasTitle] = {
    translation: ["Every molecule has a role.", "From choreography to coordinates."],
    folding: ["One sequence, three scales.", "Three views of villin."],
    recognition: ["Two faces of a receptor.", "From fragment to complex."],
    defense: ["At the lipid surface.", "One chain and a pair."],
    clock: ["Two hormones, two signals.", "Either side of the pituitary."],
    insulin: ["Two chains, three bridges.", "The message and its receiver."],
  }[f.study];
  const position = films.indexOf(f);
  const previous = films[(position + films.length - 1) % films.length];
  const next = films[(position + 1) % films.length];
  return <article className={s.hall} data-study={f.study} key={f.slug}>
    <EditorialJsonLd type="Article" metadata={cinemaMeta(f)} parent={{ name: "Molecular Cinema", path: "/cinema" }} citation={f.sources[0].url} />
    <div className={s.wrap}>
      <Trail title={f.title} />
      <small>Film {f.number} / {f.institution} · {f.yearLabel} {f.year}</small>
      <h1>{f.title}</h1>
      <p className={s.deck}>{f.subtitle}</p>
      <p className={s.intro}>{f.introduction}</p>
      <nav className={s.controls} aria-label="Exhibition sections">
        <a href="#screen">Film</a>
        {original ? <a href="#sources">Sources</a> : folding ? <a href="#fold">Contact map</a> : <a href="#theater">Translation theater</a>}
        <a href="#cast">{folding ? "Levels of structure" : "Molecular cast"}</a>
        <a href="#coordinates">Structures</a><a href="#limits">Limitations</a>
      </nav>
      <section id="screen" tabIndex={-1}>
        <h2 className={s.film}>{f.original}</h2>
        <ScreeningRoom key={f.slug} title={"Film " + f.number + " · " + f.title}>
        {f.video.provider === "original" ?
          <SilentFilm track={commentaryFor(f)} key={f.slug} study={f.study} shots={f.annotations} duration={f.video.duration} /> : <>
        <ScientificVideo track={commentaryFor(f)} video={f.video} title={f.original} annotations={f.annotations}><Poster study={f.study} /></ScientificVideo>
        <p>Playback unavailable? <a href={f.archive.url}>Visit {f.archive.label} ↗</a></p>
        </>}
        </ScreeningRoom>
        <nav aria-label="Screening order" className={s.order}>
          <Link href="/cinema">All films</Link>
          {films.map(item => <Link key={item.slug} prefetch={false}
            href={"/cinema/" + item.slug + "#screen"} aria-current={item === f ? "page" : undefined}
            aria-label={"Film " + item.number + " · " + item.title}>{item.number}</Link>)}
        </nav>
        <p className={s.intro}>{f.history}</p>
        <p>{f.credits} <a href="#sources">Film sources ↓</a></p>
      </section>
    </div>
    <div className={s.paper}><div className={s.wrap}>
      {original ? null : folding ? <FoldStudy /> : <TranslationPlate />}
      <p><Link href={"/cinema/classroom#film-" + f.number}>Classroom · Study film {f.number} →</Link></p>
      <section id="cast">
        <small>Fig. 01 / {f.topics.join(" · ")}</small>
        <h2>{castTitle}</h2>
        <p>{folding ? "Read the same chain at three levels." : "Read the italic parts as stage directions."} Follow each PDB code to its experimental model below.</p>
        {f.cast.map(c => <div className={s.row} key={c.name}>
          <h3>{c.name}<em>{c.metaphor}</em></h3>
          <div><p>{c.role}</p><a href={"#model-" + c.pdb}>PDB {c.pdb}</a> · <Link href={c.href}>{c.reading}</Link></div>
        </div>)}
      </section>
      <section id="coordinates">
        <small>Fig. 02 / A comparative atlas</small>
        <h2>{atlasTitle}</h2>
        <p>Open the 3D model to rotate it, or visit the Protein Data Bank entry for the experiment and its primary paper.</p>
        {f.structures.map((m,i) => <figure className={s.row} id={"model-" + m.id} key={m.id}>
          <div><small>02.{i+1} / {m.topic}</small><em>{m.stage}</em></div>
          <figcaption>{m.evidence}
            <div><a href={"https://www.rcsb.org/structure/" + m.id}>PDB {m.id}</a> · <a href={"https://www.rcsb.org/3d-view/" + m.id}>Explore {m.id} in 3D ↗</a></div>
          </figcaption>
        </figure>)}
        <Link className={s.atlasLink} prefetch={false} href="/molecular-atlas#cinema-strip">
          Browse film structures in the molecular atlas →
        </Link>
      </section>
      <section id="limits">
        <small>After the credits</small>
        <h2>{folding || original ? "What the film can show" : "Where the analogy ends"}</h2>
        {f.limitations.map(p => <p key={p}>{p}</p>)}
      </section>
      <section id="sources">
        <h3>Film sources and rights</h3>
        {f.sources.map(ref => <p key={ref.url}><a href={ref.url}>{ref.title}</a></p>)}
        <p>{f.rights}</p>
        <p><Link href={"/cinema/archives#film-" + f.number}>Film {f.number} in the Archives · Prints, notes and citations →</Link></p>
        <p>Published {f.published} · Editorial check {f.reviewed}</p>
      </section>
    </div></div>
    <footer className={s.wrap}>
      <nav className={s.continue} aria-label="Continue screening">
        {([["Previous", previous], ["Next", next]] as const).map(([label, item]) =>
          <Link key={label} data-study={item.study} prefetch={false} href={"/cinema/" + item.slug + "#screen"}>
            <Poster study={item.study} />
            <span><small>{label} · {item.number}</small>{item.title}</span>
          </Link>
        )}
      </nav>
      <Link href="/cinema">← All films</Link>
    </footer>
  </article>;
}
