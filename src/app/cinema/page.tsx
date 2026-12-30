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
    <p className={s.intro}>How do you film something too small to see? Each screening pairs a filmmaker’s answer with the molecular evidence we can explore today.</p>
    {films.map(f => <Link className={s.bill} key={f.slug} href={"/cinema/" + f.slug}>
      <Poster study={f.study} />
      <div><small>Film {f.number} / {f.yearLabel} {f.year}</small>
        <h2>{f.title}</h2>
        <p>{f.subtitle}</p>
        <p>{f.original}</p>
        <strong>Enter screening room →</strong>
      </div>
    </Link>)}
  </div></div>;
}
