import Link from "next/link";
import { collection, type ScientificFilm } from "@/lib/cinema";
import { Poster } from "./Poster";
import s from "./cinema.module.css";

export function ScreeningOrder({ film }: { film: ScientificFilm }) {
  return <nav aria-label="Screening order" className={s.order}>
          <Link href="/cinema">All films</Link>
          {collection.map(item => <Link key={item.slug} prefetch={false}
            href={"/cinema/" + item.slug + "#screen"} aria-current={item.slug === film.slug ? "page" : undefined}
            aria-label={"Film " + item.number + " · " + item.title}>{item.number}</Link>)}
        </nav>;
}

export function ContinueScreening({ film }: { film: ScientificFilm }) {
  const position = collection.findIndex(f => f.slug === film.slug);
  const previous = collection[(position + collection.length - 1) % collection.length];
  const next = collection[(position + 1) % collection.length];
  return <nav className={s.continue} aria-label="Continue screening">
        {([["Previous", previous], ["Next", next]] as const).map(([label, item]) =>
          <Link key={label} data-study={item.study} prefetch={false} href={"/cinema/" + item.slug + "#screen"}>
            <Poster study={item.study} />
            <span><small>{label} · {item.number}</small>{item.title}</span>
          </Link>
        )}
      </nav>;
}
