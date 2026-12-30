import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { films } from "@/lib/cinema";
import { Poster } from "../Poster";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function FilmCard({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = films.find(entry => entry.slug === slug);
  if (!film) notFound();
  const folding = film.study === "folding";
  const recognition = film.study === "recognition";
  const defense = film.study === "defense";
  const clock = film.study === "clock";
  const accent = clock ? "#bdd7fa" : defense ? "#ff9299" : recognition ? "#ff927f" : folding ? "#82dbd6" : "#efbc79";
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: clock ? "#07152e" : defense ? "#280e19" : recognition ? "#201926" : folding ? "#101f29" : "#181c19", color: "#fcf6e7" }}>
      <div style={{ display: "flex", width: 620, height: 630, padding: "56px 0 56px 60px", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontSize: 25, letterSpacing: 4 }}>PROTEIN PEPTIDE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 25, color: accent, letterSpacing: 3, marginBottom: 24 }}>
            {"MOLECULAR CINEMA  /  " + film.number}
          </div>
          <div style={{ display: "flex", width: clock || defense || recognition ? 540 : 500, fontSize: clock || defense ? 80 : recognition ? 86 : 94, lineHeight: 1.03, letterSpacing: -4 }}>{film.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: accent }}>
          {(clock ? "GH pulses" : defense ? "LL-37" : recognition ? "GLP-1" : folding ? "Protein folding" : "Protein synthesis") + "   /   " + film.yearLabel + " " + film.year}
        </div>
      </div>
      <div style={{ display: "flex", width: 580, height: 630, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ display: "flex", width: 960, height: 540, flexShrink: 0 }}>
          <Poster study={film.study} />
        </div>
      </div>
    </div>, size);
}
