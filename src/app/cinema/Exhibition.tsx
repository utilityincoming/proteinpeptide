import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import type { ScientificFilm } from "@/lib/cinema";
import s from "./cinema.module.css";

export function cinemaMeta(f?: ScientificFilm) {
  const path = f ? "/cinema/" + f.slug : "/cinema";
  const meta = pageMetadata(f ? f.title + " · " + f.original.split(":")[0] + " in " + f.year : "Molecular Cinema · Life, frame by frame",
    f ? "Explore the 1971 protein synthesis film through human choreography, seven molecular roles and the structures that reveal how translation works."
      : "Watch the history of molecular biology unfold through archival film, original viewing notes and three-dimensional structures.", path);
  const images = [{ url: "/cinema/opengraph-image", width: 1200, height: 630, alt: "Molecular Cinema · Life, frame by frame" }];
  meta.openGraph.images = images;
  meta.twitter.images = images;
  return meta;
}

export function Trail({ title }: { title?: string }) {
  return <nav aria-label="Breadcrumb" className={s.trail}>
    <Link href="/">Home</Link> / {title ? <><Link href="/cinema">Molecular Cinema</Link> / {title}</> : "Molecular Cinema"}
  </nav>;
}

export { CinemaPrint as Print } from "@/components/CinemaPrint";
