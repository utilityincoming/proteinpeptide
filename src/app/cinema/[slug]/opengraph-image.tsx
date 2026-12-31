import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { screeningPages } from "@/lib/cinema";
import { Poster } from "../Poster";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function FilmCard({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = screeningPages.find(entry => entry.slug === slug);
  if (!film) notFound();
  const [label, accent, background, width, fontSize] = ({
    letters: ["Oxytocin and vasopressin", "#70e1cc", "#08182f", 535, 90],
    conversation: ["Vasopressin", "#ffad78", "#08182f", 540, 80],
    translation: ["Protein synthesis", "#efbc79", "#181c19", 500, 94],
    folding: ["Protein folding", "#82dbd6", "#101f29", 500, 94],
    recognition: ["GLP-1", "#ff927f", "#201926", 540, 86],
    defense: ["LL-37", "#ff9299", "#280e19", 540, 80],
    clock: ["GH pulses", "#bdd7fa", "#07152e", 540, 80],
    insulin: ["Insulin", "#f7bf63", "#092c29", 540, 92],
  } as const)[film.study];
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background, color: "#fcf6e7" }}>
      <div style={{ display: "flex", width: 620, height: 630, padding: "56px 0 56px 60px", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontSize: 25, letterSpacing: 4 }}>PROTEIN PEPTIDE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 25, color: accent, letterSpacing: 3, marginBottom: 24 }}>
            {"MOLECULAR CINEMA  /  " + film.number}
          </div>
          <div style={{ display: "flex", width, fontSize, lineHeight: 1.03, letterSpacing: -4 }}>{film.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: accent }}>
          {label + "   /   " + film.yearLabel + " " + film.year}
        </div>
      </div>
      <div style={{ display: "flex", width: 580, height: 630, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ display: "flex", width: 960, height: 540, flexShrink: 0 }}>
          <Poster study={film.study} />
        </div>
      </div>
    </div>, size);
}
