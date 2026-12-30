import { Poster } from "./Poster";
import Link from "next/link";
import { films } from "@/lib/cinema";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { cinemaMeta, Trail } from "./Exhibition";
import s from "./cinema.module.css";

export const metadata = cinemaMeta();

export default function Cinema() {
  return <div className={s.hall}><div className={s.wrap}>
    <EditorialJsonLd type="CollectionPage" metadata={metadata} parts={films.map(f => "/cinema/" + f.slug)} />
    <Trail />
    <h1>Molecular Cinema</h1>
    <p className={s.deck}>Life, frame by frame.</p>
    <p className={s.intro}>How do you film something too small to see? Follow a chain from assembly to folding, then watch a peptide carry a message to a cell.</p>
    <div className={s.program}>
      {films.map(f => {
        const room = "/cinema/" + f.slug;
        const folding = f.study === "folding";
        const recognition = f.study === "recognition";
        return <article key={f.slug} className={recognition ? s.feature : folding ? s.cool : undefined}>
          <small>Film {f.number} · {f.yearLabel} {f.year}</small>
          <Link className={s.ticket} href={room} prefetch={false}>
            <Poster study={f.study} />
            <h2>{f.title}</h2>
          </Link>
          <p><em>{f.original}</em></p>
          <div className={s.actions}>
            <Link href={room + "#screen"} prefetch={false} aria-label={"Watch " + f.original}>Watch film →</Link>
            <Link href={room + (recognition ? "#coordinates" : folding ? "#fold" : "#theater")} prefetch={false}>
              {recognition ? "Compare structures" : folding ? "Explore the contact map" : "Explore translation theater"}
            </Link>
          </div>
        </article>;
      })}
    </div>
  </div></div>;
}
