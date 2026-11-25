import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Protein Peptide",
    short_name: "Protein Peptide",
    description:
      "Evidence-tiered reference for peptides and bioactive proteins. Research-use-only entries are listed separately.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f8fc",
    theme_color: "#111a29",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
