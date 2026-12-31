import { volumeTwo } from "@/lib/cinema-volume-two";
import { Frame } from "./the-chemical-conversation/Frame";
import ii from "./the-chemical-conversation/conversation.module.css";
import { commentaryFor } from "@/lib/cinema-commentary";
import { ProjectionRoom } from "./ProjectionRoom";
import { Overture } from "./Overture";
import { Timeline } from "./Timeline";
import v from "./volume.module.css";
import { Poster } from "./Poster";
import Link from "next/link";
import { collection, films, milestones } from "@/lib/cinema";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { cinemaMeta, Trail } from "./Exhibition";
import s from "./cinema.module.css";

export const metadata = cinemaMeta();

export default function Cinema() {
  return <div className={s.hall}><div className={s.wrap}>
    <EditorialJsonLd type="CollectionPage" metadata={metadata} parts={collection.map(f => "/cinema/" + f.slug)} />
    <Trail />
    <Overture />
    <p className={s.deck}>Life, frame by frame.</p>
    <nav aria-label="Volumes" className={v.links}>
      <a href="#volume-two">II · {volumeTwo.title} ↓</a>
      <a href="#volume-one">I · The Choreography of Life ↓</a>
    </nav>
    <section className={ii.premiere} id="volume-two">
      <Link href={volumeTwo.film.path} aria-label="Open Film 007">
        <Frame index={1} fraction={1} />
      </Link>
      <div>
        <small>Volume II / Film {volumeTwo.film.number}</small>
        <h2>{volumeTwo.title}</h2>
        <p><em>{volumeTwo.film.title}</em><br />{volumeTwo.film.subtitle}</p>
        <div className={ii.links}>
          <Link href={volumeTwo.film.path + "#screen"}>Watch film →</Link>
          <Link href={volumeTwo.film.path + "#study"}>Study guide →</Link>
        </div>
      </div>
    </section>
    <section id="volume-one">
      <small>Volume I / {films.length} films</small>
      <h2>The Choreography of Life</h2>
    </section>
    <nav aria-label="Collection resources" className={v.links}>
      <a href="#program">Volume I posters ↓</a>
      <a href="#timeline">Scientific timeline ↓</a>
      <Link href="/cinema/archives">The Archives →</Link>
      <Link href="/cinema/classroom">Classroom →</Link>
      <a href="#projection">Projection Room ↓</a>
    </nav>
    <div className={s.program} id="program">
      {films.map(f => {
        const room = "/cinema/" + f.slug;
        const folding = f.study === "folding";
        const original = f.video.provider === "original";
        return <article key={f.slug} data-study={f.study}>
          <Link className={s.ticket} href={room} prefetch={false}>
            <div className={v.print}>
              <Poster study={f.study} />
              <div className={v.imprint}>
                <span>{f.number}</span>
                <small>{f.yearLabel} {f.year}</small>
              </div>
            </div>
            <h2>{f.title}</h2>
          </Link>
          <p><em>{f.original}</em></p>
          <div className={s.actions}>
            <Link href={room + "#screen"} prefetch={false} aria-label={"Watch " + f.original}>Watch film →</Link>
            <Link href={room + (original ? "#coordinates" : folding ? "#fold" : "#theater")} prefetch={false}>
              {original ? "Compare structures" : folding ? "Explore the contact map" : "Explore translation theater"}
            </Link>
          </div>
        </article>;
      })}
    </div>
    <ProjectionRoom program={collection.map(film => {
      const { slug, number, title, video, annotations, study } = film;
      return { slug, number, title, video, annotations, study, track: commentaryFor(film) };
    })} />
    <Timeline events={milestones} />
    <Link href="/molecular-atlas#cinema-strip" prefetch={false} className={s.atlasLink}>
      Browse film structures in the molecular atlas →
    </Link>
  </div></div>;
}
