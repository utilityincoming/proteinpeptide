import { directorEssay } from "@/lib/cinema-lens";
import Image from "next/image";
import { volumeTwo } from "@/lib/cinema-volume-two";
import ii from "./the-chemical-conversation/conversation.module.css";
import { commentaryFor } from "@/lib/cinema-commentary";
import { ProjectionRoom } from "./ProjectionRoom";
import { Overture } from "./Overture";
import { Timeline } from "./Timeline";
import v from "./volume.module.css";
import { Poster } from "./Poster";
import Link from "next/link";
import finale from "./finale.module.css";
import { audience, collection, films, milestones, volumeThree, volumeOf } from "@/lib/cinema";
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
      <Link href="/cinema/cutting-room">The Cutting Room →</Link>
      <a href="#volume-three">III · The Machinery of Motion ↓</a>
      <a href="#volume-two">II · {volumeTwo.title} ↓</a>
      <a href="#volume-one">I · The Choreography of Life ↓</a>
    </nav>
    <section className={finale.premiere} id="final-reel" data-study="photon">
      <Link href="/cinema/the-audience" aria-label="Open Film 017"><Poster study={audience.study} /></Link>
      <div>
        <small>Film 017 / Series finale · 72 seconds</small>
        <h2>{audience.title}</h2>
        <p>{audience.subtitle}</p>
        <nav aria-label="The final reel">
          <Link href="/cinema/the-audience#screen">Screen the finale →</Link>
          <Link href="/cinema/the-audience#photon">One Photon →</Link>
          <Link href="/cinema/the-audience#credits">Closing credits →</Link>
        </nav>
      </div>
    </section>
    <section className={v.motion} id="volume-three" data-study="motor">
      <header>
        <small>Volume III / Life does not stand still.</small>
        <h2>The Machinery of Motion</h2>
        <a href="#final-reel">Volume III closes with The Audience ↑</a>
      </header>
      {volumeThree.filter(f => f !== audience).reverse().map(f => <article key={f.slug} className={v.machine} data-study={f.study}>
        <Link href={"/cinema/" + f.slug} aria-label={"Open Film " + f.number}><Poster study={f.study} /></Link>
        <div>
          <small>Film {f.number}{f.video.provider === "original" && " / " + f.video.duration + " seconds"}</small>
          <h3>{f.title}</h3>
          <p>{f.subtitle}</p>
          <div className={v.links}>
            <Link href={"/cinema/" + f.slug + "#screen"}>Screen the film →</Link>
            <Link href={"/cinema/" + f.slug + "#" + f.study}>{f.study === "wave" ? "Follow the bend" : f.study === "force" ? "Change the load" : f.study === "rotor" ? "Turn the shaft" : "Track a head"} →</Link>
          </div>
        </div>
      </article>)}
      <div className={v.links}>
        <a href="#projection">Screen the motor trilogy ↓</a>
        <Link href="/cinema/classroom#field">Two fields, 1971 →</Link>
        <Link href="/cinema/classroom#motion">Compare three motors →</Link>
      </div>
    </section>
    <section className={ii.premiere} id="volume-two">
      <header className={ii.heading}>
        <small>Volume II / Special edition · 007–012</small>
        <h2>{volumeTwo.title}</h2>
        <div className={ii.links}><a href="#projection">Screen Volume II ↓</a><a href="#edition">Director’s essay &amp; prints ↓</a></div>
      </header>
      {collection.filter(f => volumeOf(f) === "II").map(f => {
        const room = "/cinema/" + f.slug;
        return <article key={f.slug} data-study={f.study}>
          <Link href={room} aria-label={"Open Film " + f.number}>
            <Poster study={f.study} />
            <small>Film {f.number}</small>
            <h3>{f.title}</h3>
          </Link>
          <p><em>{f.subtitle}</em></p>
          <div className={ii.links}>
            <Link href={room + "#screen"}>Watch film →</Link>
            {f.study === "frame" ? <Link href={room + "#lens"}>Evidence Lens →</Link> :
              f.study === "fade" ? <Link href={room + "#partners"}>Compare partners →</Link> :
              f.study === "silence" ? <Link href={room + "#decay"}>Explore decay →</Link> :
              f.study === "relay" ? <Link href={room + "#pathway"}>Explore the signal →</Link> :
              f.study === "letters" ? <Link href={room + "#compare"}>Compare sequences →</Link> :
              <Link href={room + "#study"}>Study guide →</Link>}
          </div>
        </article>;
      })}
    </section>
    <section className={v.edition} id="edition">
      <a download href="/cinema-archives/volume-ii.svg">
        <Image unoptimized width={960} height={1280} src="/cinema-archives/volume-ii.svg" alt="Volume II collector’s poster · Download SVG" />
      </a>
      <div>
        <small>Director’s essay / Volume II</small>
        <h2>One second earlier</h2>
        {directorEssay.map(p => <p key={p}>{p}</p>)}
        <div className={ii.links}>
          <Link href="/cinema/the-missing-frame#lens">Try the Evidence Lens →</Link>
          <Link href="/cinema/classroom#editing">Compare 011 and 012 →</Link>
          <a download href="/cinema-archives/volume-ii.svg">Collector’s poster (SVG) ↓</a>
          <a download href="/cinema-archives/volume-ii-evidence.txt">Evidence guide (TXT) ↓</a>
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
      return { volume: volumeOf(film), slug, number, title, video, annotations, study, track: commentaryFor(film) };
    })} />
    <Timeline events={milestones} />
    <Link href="/molecular-atlas#cinema-strip" prefetch={false} className={s.atlasLink}>
      Browse film structures in the molecular atlas →
    </Link>
  </div></div>;
}
