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

// A contact print of a moving figure, drawn from joint positions.
export function Print() {
  return <svg aria-hidden="true" viewBox="0 0 960 540" width="960" height="540" className={s.print}>
    <rect width="960" height="540" fill="#181c19"/>
    {[0,1].map(i => <g key={i} transform={"translate(" + (i ? 927 : 15) + ",0)"}>
      {Array.from({length: 15}, (_,j) => <rect key={j} y={j*36+7} width="18" height="22" rx="3" fill="#999a79"/>)}
    </g>)}
    <g transform="translate(480 270) rotate(-26)">
      {[125,207,300,395].map(r => <circle key={r} r={r} fill="none" stroke="#545a47" strokeDasharray="2 5"/>)}
      {Array.from({length: 42}, (_,i) => {
        const angle = i * 11;
        const a = Math.round(29 * Math.sin(i * .51));
        const b = Math.round(23 * Math.cos(i * .51));
        return <g key={i} transform={"rotate("+angle+") translate("+(110+i*6.6)+" 0) rotate(90)"}
          stroke={i%6 < 3 ? "#e7b267" : "#dcddbb"} strokeWidth="8" strokeLinecap="round" fill="none">
          <circle cy="-39" r="8" fill="currentColor" strokeWidth="5"/>
          <path d={"M0 -23L0 5M-25 "+(a-15)+"L0 -18L25 "+(-a-15)+"M-18 "+(32+b/2)+"L0 4L18 "+(32-b/2)}/>
        </g>;
      })}
    </g>
  </svg>;
}
