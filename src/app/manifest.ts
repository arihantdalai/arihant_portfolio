import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arihant Dalai | Portfolio",
    short_name: "Arihant",
    description: "Official website of Arihant Dalai - developer and tech enthusiast.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/favicon.ico",
        type: "image/x-icon",
        sizes: "48x48",
      },
      {
        src: "/favicon-96x96.png",
        type: "image/png",
        sizes: "96x96",
      },
      {
        src: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
      {
        src: "/icon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
  };
}
