import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Illustrated glossary. A sample evidence label shows the preclinical tier separately from its source date.";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard(
    "Illustrated glossary",
    "Read a molecular diagram and understand the labels on a compound record.",
    <div style={{
      width: "100%",
      border: "2px solid #d4dfea",
      borderRadius: 21,
      backgroundColor: "#ffffff",
      padding: 27,
      display: "flex",
      flexDirection: "column",
      gap: 17,
    }}>
      <span style={{ fontSize: 28, fontWeight: 700 }}>How a claim is labeled</span>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #d4dfea", paddingTop: 19 }}>
        <span style={{ fontSize: 22 }}>Evidence tier</span>
        <span style={{ fontSize: 21, color: "#194fb3", backgroundColor: "#eaf2fe", borderRadius: 6, padding: "6px 9px" }}>Preclinical</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 22 }}>Source date</span>
        <span style={{ fontSize: 21, color: "#354963" }}>2024 (example)</span>
      </div>
    </div>,
  );
}
