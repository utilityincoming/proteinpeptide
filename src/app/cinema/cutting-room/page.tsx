import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { collection } from "@/lib/cinema";
import { lensFor } from "@/lib/cinema-cuts";
import { pageMetadata } from "@/lib/site";
import { CuttingRoom } from "../EvidenceLens";
import { Trail } from "../Exhibition";
import s from "../cinema.module.css";

export const metadata = pageMetadata("The Cutting Room · Molecular Cinema",
  "Edit seventeen diagrams from Molecular Cinema. Separate observations from inferences, reverse a sequence and see which parts of a scientific illustration change.",
  "/cinema/cutting-room");
metadata.openGraph.images = metadata.twitter.images = [
  { url: "/cinema/opengraph-image", width: 1200, height: 630, alt: "Molecular Cinema · The Cutting Room" },
];

export default function Studio() {
  return <article className={s.hall}>
    <EditorialJsonLd type="CollectionPage" metadata={metadata} parent={{ name: "Molecular Cinema", path: "/cinema" }}
      parts={collection.map(f => "/cinema/" + f.slug)} />
    <div className={s.wrap}>
      <Trail title="The Cutting Room" />
      <small>Scientific Integrity Edition · Volumes I–III</small>
      <h1>The Cutting Room</h1>
      <p className={s.deck}>Change the edit. What stays true?</p>
      <p>Pick a film. Open Illustrated to change the timing of a diagram, then strip the picture back to its sources.</p>
      <nav className={s.controls} aria-label="Cutting Room resources">
        <a href="#method">How we make the films ↓</a>
        <Link href="/cinema/classroom#intervals">Teaching exercise →</Link>
        <a download href="/cinema-archives/evidence-collection.txt">All seventeen cards (TXT) ↓</a>
      </nav>
      <CuttingRoom cards={collection.map(lensFor)} />
    </div>
    <div className={s.paper}><div className={s.wrap}>
      <section id="method">
        <small>Method / Molecular Cinema</small>
        <h2>How we make the films</h2>
        <p>Every scene begins with a question. In Film 005 it was a question about the gaps between blood samples. In Film 011 it was a question about the location of a signal.</p>
        <h3>01 / Find the observation</h3>
        <p>We start with the experiment and its limits. A Protein Data Bank entry gives us a model fitted to experimental evidence. It may contain only a fragment of a protein. We check the preparation and identify which partners appear together.</p>
        <h3>02 / Make the inference explicit</h3>
        <p>We ask what else could explain the same observations. A smooth curve between samples is one possible reconstruction. A cut between two structures can suggest an order neither experiment measured.</p>
        <h3>03 / Draw the missing time</h3>
        <p>Our original shorts use timed vector drawings. We choose the colors, viewing angle, pace and cuts. The archive film and simulation have their own production histories. Here we edit separate diagrams so those sources stay intact.</p>
        <p>Even the Observed view uses simplified marks. Choose “Show only what we know” to remove the drawing and read the finding alongside its references.</p>
        <Link href="/cinema/archives">Browse the prints, transcripts and citations →</Link>
      </section>
    </div></div>
  </article>;
}
