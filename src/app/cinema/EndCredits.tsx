import Link from "next/link";
import { collection, milestones, volumeOf, type ScientificFilm } from "@/lib/cinema";
import s from "./finale.module.css";

// Selected scientific or film credits, in addition to each film’s full sources.
const credits: Record<ScientificFilm["study"],string> = {
  translation: "Paul Berg and the Stanford performers",
  folding: "Peter Freddolino and Klaus Schulten",
  recognition: "Zhang and colleagues",
  defense: "G. Wang",
  clock: "Takahashi, Kipnis and Daughaday",
  insulin: "Toronto insulin researchers",
  conversation: "L. Wang and colleagues",
  letters: "J. G. Meyerowitz and colleagues",
  relay: "Tesmer and colleagues",
  silence: "Huai, Colicelli and Ke",
  fade: "Daly and colleagues",
  frame: "Teixeira and colleagues",
  motor: "Yildiz and colleagues",
  rotor: "Noji, Yasuda and colleagues",
  force: "Finer, Simmons and Spudich",
  wave: "Summers, Gibbons, Lin and Nicastro",
  photon: "Palczewski and colleagues",
};

export function EndCredits() {
  return <footer id="credits" className={s.credits}>
    <small>Molecular Cinema / 001–017</small>
    <h2>Everyone in the room</h2>
    <p>Seventeen films, three volumes and one audience. Selected contributions and structural records appear below.</p>
    <ol>
      {collection.map(f => {
        const event = milestones.find(m => m.number===f.number)!;
        return <li key={f.slug}>
          <small>{volumeOf(f)} / {f.number}</small>
          <div>
            <Link href={"/cinema/" + f.slug + "#screen"}>{f.title}</Link>
            <p>{event.text}</p>
            <a href={event.source}>{credits[f.study]} · {event.year} ↗</a>
          </div>
          <div className={s.pdb}>{f.structures.map(m => <a key={m.id} href={"https://www.rcsb.org/structure/"+m.id}>{m.id}</a>)}</div>
        </li>;
      })}
    </ol>
    <div className={s.coda}>
      <p>Life, frame by frame.</p>
      <Link href="/cinema/protein-synthesis-1971#screen">Return to where it began →</Link>
    </div>
  </footer>;
}
