import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gloron",
    short_name: "Gloron",
    description: "Software engineering and AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a1710",
    theme_color: "#0a1710",
    icons: [
      { src: "/brand/gloron-icon.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/gloron-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
