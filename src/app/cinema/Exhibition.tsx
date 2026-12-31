import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import type { ScientificFilm } from "@/lib/cinema";
import s from "./cinema.module.css";

export function cinemaMeta(f?: ScientificFilm) {
  const path = f ? "/cinema/" + f.slug : "/cinema";
  const meta = pageMetadata(f ? f.metaTitle : "Molecular Cinema · Life, frame by frame",
    f ? f.description
      : "Explore three volumes of molecular cinema, from the choreography of protein synthesis to the steps of a molecular motor, with study guides and film notes.", path);
  const images = [{ url: path + "/opengraph-image", width: 1200, height: 630, alt: f ? "Film " + f.number + " · " + f.title : "Molecular Cinema · Life, frame by frame" }];
  meta.openGraph.images = images;
  meta.twitter.images = images;
  return meta;
}

export function Trail({ title }: { title?: string }) {
  return <nav aria-label="Breadcrumb" className={s.trail}>
    <Link href="/">Home</Link> / {title ? <><Link href="/cinema">Molecular Cinema</Link> / {title}</> : "Molecular Cinema"}
  </nav>;
}


