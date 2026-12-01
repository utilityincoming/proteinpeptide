import { molecularData } from "@/lib/molecular-data";
import { ImageResponse } from "next/og";
import type { Compound } from "@/lib/compound";
import { CLASS_META } from "@/lib/compound";
import { classRow } from "@/lib/class-hubs";
import { socialCard, socialCardSize } from "./SocialCard";

export function recordCard(records: Compound[]) {
  const rows = records.map(classRow);
  if (rows.length === 2) {
    return new ImageResponse(
      (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            padding: 56,
            background: "#101d32",
            color: "#f5f8fc",
          }}
        >
          <span style={{ fontSize: 26 }}>
            Protein Peptide · Molecular comparison
          </span>
          <span style={{ fontSize: 48, marginTop: 24 }}>
            {rows.map((r) => r.name).join(" vs ")}
          </span>
          <div style={{ display: "flex", gap: 24, marginTop: 28 }}>
            {rows.map((r, i) => (
              <div
                key={r.slug}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: 526,
                  gap: 10,
                  padding: 24,
                  borderRadius: 12,
                  background: "#f5f8fc",
                  color: "#101d32",
                  fontSize: 28,
                }}
              >
                <span style={{ color: "#194fb3", fontSize: 32 }}>{r.name}</span>
                <span>{CLASS_META[records[i].molecularClass].label}</span>
                <span>
                  {r.count === undefined
                    ? "Residue count unavailable"
                    : `${r.count} residues`}
                </span>
                <span>
                  {r.market} · {r.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      socialCardSize,
    );
  }
  const [compound] = records;
  const [row] = rows;
  const mass = molecularData(compound).weight;
  return socialCard(
    row.name,
    CLASS_META[compound.molecularClass].label,
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        width: "100%",
        backgroundColor: "#ffffff",
        borderLeft: "6px solid #194fb3",
        padding: 24,
        fontSize: 28,
      }}
    >
      <span>
        {row.count === undefined
          ? "Residue count unavailable"
          : `${row.count} residues`}
      </span>
      {mass !== undefined && <span>{mass} g/mol</span>}
      <span style={{ color: "#194fb3" }}>
        {row.market} · {row.tier}
      </span>
    </div>,
    row.name.length >= 20 ? 58 : 69,
  );
}
