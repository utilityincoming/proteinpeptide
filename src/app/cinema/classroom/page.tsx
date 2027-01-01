import { collection, volumeOf } from "@/lib/cinema";
import Image from "next/image";
import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { archiveEntry } from "@/lib/cinema-archives";
import { pathways } from "@/lib/cinema-classroom";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { Trail } from "../Exhibition";
import { Check, PrintEdition } from "./Controls";
import hall from "../cinema.module.css";
import s from "./classroom.module.css";

function volumes(lessons: (typeof pathways)[number]["lessons"]) {
  const ids = [...new Set(lessons.map(({ film }) => volumeOf(film)))].sort();
  return (ids.length === 1 ? "Volume " : "Volumes ") + ids.join(" and ");
}

export const metadata = pageMetadata("Molecular Cinema Classroom",
  "Teach molecular biology through seventeen films with guided screenings, interactive questions, printable study sheets and separate educator answer keys.",
  "/cinema/classroom");
metadata.openGraph.images = metadata.twitter.images = [
  { url: "/cinema/opengraph-image", width: 1200, height: 630, alt: "Molecular Cinema · Volumes I–III" },
];

export default function Classroom() {
  return <div className={s.classroom}>
    <EditorialJsonLd type="CollectionPage" metadata={metadata} parent={{ name: "Molecular Cinema", path: "/cinema" }}
      parts={collection.map(film => "/cinema/" + film.slug)} />
    <header className={hall.hall}><div className={hall.wrap}>
      <Trail title="Classroom" />
      <small>Volumes I–III · Guided screenings</small>
      <h1>Molecular Cinema Classroom</h1>
      <p className={hall.deck}>One question per screening.</p>
      <p>Choose a double feature or the trilogy. Read each viewing prompt, screen the film, then return to test your interpretation against the evidence.</p>
      <nav id="pathways" aria-label="Learning pathways" className={s.index}>
        {pathways.map(({ id, title, lessons }, i) => <a key={id} href={"#" + id}>
          <small>{String(i+1).padStart(2, "0")} / Films {lessons.map(l => l.film.number).join(" + ")}</small>
          <div>{title} ↓</div>
          <span>{lessons.map(({ film }) => <Image key={film.slug} unoptimized width={960} height={1200}
            alt="" src={archiveEntry(film).base + "poster.svg"} />)}</span>
        </a>)}
      </nav>
    </div></header>
    {pathways.map(({ id, title, lessons, question, synthesis }, i) => <section key={id} id={id} className={s.path}>
      <header>
        <small>Pathway {String(i+1).padStart(2, "0")} / {volumes(lessons)}</small>
        <h2>{title}</h2>
        <p className={s.question}>{question}</p>
        <div className={s.links}><PrintEdition id={id} /><a href={"#key-" + id}>Read answer key ↓</a></div>
      </header>
      {lessons.map((lesson, j) => {
        const { film, guide, model } = lesson;
        const { plate, base, url } = archiveEntry(film);
        const next = lessons[j+1];
        const nextId = next && ("anchor" in next ? next.anchor : "film-" + next.film.number);
        return <article key={film.slug} id={"anchor" in lesson ? lesson.anchor : "film-" + film.number} className={s.lesson}>
          <div>
            <small>{title} · Film {film.number}</small>
            <h3>{film.title}</h3>
            <p>{guide.objective}</p>
            <figure>
              <a href={base + "figure.svg"} download><Image unoptimized width={960} height={900}
                src={base + "figure.svg"} alt={plate[1] + " " + plate[2]} /></a>
              <figcaption>Plate {film.number} · {plate[0]} <span>· <a href={base + "figure.svg"} download>Download SVG ↓</a></span></figcaption>
            </figure>
          </div>
          <div>
            <h4>Before viewing</h4><p>{guide.before}</p>
            <h4>Watch for</h4><p>{guide.watch}</p>
            <div className={s.links}>
              <Link href={"/cinema/" + film.slug + "#screen"} prefetch={false}>Screen film {film.number} →</Link>
              <Link href={"/cinema/" + film.slug + "#lens"}>Evidence Lens →</Link>
              <Link href={"/cinema/archives#film-" + film.number}>{film.video.provider === "original" ? "Transcript" : "Viewing guide"}</Link>
            </div>
            <h4>After viewing</h4>
            <Check question={guide.check} choices={guide.choices} correct={guide.correct} why={guide.why} />
            <h4>Discuss</h4><p>{guide.discuss}</p>
            <div className={s.links}>
              <Link href={"/cinema/" + film.slug + "#model-" + model.id}>Explore PDB {model.id}</Link>
              <Link href={"/glossary#" + guide.term[0]}>{guide.term[1]} in the glossary</Link>
            </div>
            <div className={s.printOnly}>{url} · PDB {model.id}</div>
          </div>
          <a className={s.next} href={nextId ? "#" + nextId : "#compare-" + id}>
            {next ? "Next screening · " + next.film.title : "Compare the films"} →</a>
        </article>;
      })}
      <div id={"compare-" + id} className={s.compare}>
        <small>Compare the films</small><p className={s.question}>{question}</p>
        <div className={s.links}><a href={"#key-" + id}>Read answer key</a><a href="#pathways">All pathways ↑</a></div>
      </div>
      <aside id={"key-" + id} className={s.key}>
        <small>Educator edition · Answer key</small>
        <h3>{title}</h3>
        {lessons.map(({ film, guide, model }) => <div key={film.slug}>
          <h4>Film {film.number} · {film.title}</h4>
          <p><strong>{guide.correct ? "B" : "A"} · {guide.choices[guide.correct]}.</strong> {guide.why}</p>
          <p><strong>Discussion.</strong> {guide.response}</p>
          <p><a href={"https://www.rcsb.org/structure/" + model.id}>PDB {model.id}</a> · {model.evidence}</p>
          <ul>{film.sources.map(ref => <li key={ref.url}><a href={ref.url}>{ref.title}</a></li>)}</ul>
        </div>)}
        <h4>Compare the films</h4><p>{synthesis}</p>
        <div className={s.links}><PrintEdition id={id} /><a href={"#" + id}>Close key ↑</a></div>
        <div className={s.printOnly}>{absoluteUrl("/cinema/classroom#" + id)}</div>
      </aside>
    </section>)}
  </div>;
}
