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
  const defense = f.study === "defense";
  const other = films[(films.indexOf(f) + 1) % films.length];
  return <article className={s.hall}>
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
      <section id="screen">
        <h2 className={s.film}>{f.original}</h2>
        {f.video.provider === "original" ?
          <SilentFilm key={f.slug} defense={defense} shots={f.annotations} duration={f.video.duration} /> : <>
        <ScientificVideo video={f.video} title={f.original} annotations={f.annotations}><Poster study={f.study} /></ScientificVideo>
        <p>Playback unavailable? <a href={f.archive.url}>Visit {f.archive.label} ↗</a></p>
        </>}
        <p className={s.intro}>{f.history}</p>
        <p>{f.credits} <a href="#sources">Film sources ↓</a></p>
      </section>
    </div>
    <div className={s.paper}><div className={s.wrap}>
      {original ? null : folding ? <FoldStudy /> : <TranslationPlate />}
      <section id="cast">
        <small>Fig. 01 / {f.topics.join(" · ")}</small>
        <h2>{defense ? "At the lipid surface." : original ? "Two faces of a receptor." : folding ? "One sequence, three scales." : "Every molecule has a role."}</h2>
        <p>{folding ? "Read the same chain at three levels." : "Read the italic parts as stage directions."} Follow each PDB code to its experimental model below.</p>
        {f.cast.map(c => <div className={s.row} key={c.name}>
          <h3>{c.name}<em>{c.metaphor}</em></h3>
          <div><p>{c.role}</p><a href={"#model-" + c.pdb}>PDB {c.pdb}</a> · <Link href={c.href}>{c.reading}</Link></div>
        </div>)}
      </section>
      <section id="coordinates">
        <small>Fig. 02 / A comparative atlas</small>
        <h2>{defense ? "One chain and a pair." : original ? "From fragment to complex." : folding ? "Three views of villin." : "From choreography to coordinates."}</h2>
        <p>Open the 3D model to rotate it, or visit the Protein Data Bank entry for the experiment and its primary paper.</p>
        {f.structures.map((m,i) => <figure className={s.row} id={"model-" + m.id} key={m.id}>
          <div><small>02.{i+1} / {m.topic}</small><em>{m.stage}</em></div>
          <figcaption>{m.evidence}
            <div><a href={"https://www.rcsb.org/structure/" + m.id}>PDB {m.id}</a> · <a href={"https://www.rcsb.org/3d-view/" + m.id}>Explore {m.id} in 3D ↗</a></div>
          </figcaption>
        </figure>)}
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
        <p>Published {f.published} · Editorial check {f.reviewed}</p>
        {other && <p><Link href={"/cinema/" + other.slug}>Film {other.number} · {other.title} →</Link></p>}
        <Link href="/cinema">← Molecular Cinema</Link>
      </section>
    </div></div>
  </article>;
}
