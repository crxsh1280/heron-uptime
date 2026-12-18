import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Heron — Website monitoring",
    short_name: "Heron",
    description:
      "Heron checks your website every 30 seconds. If a page stops loading, you get one clear email or text, and an all-clear when it is fixed.",
    start_url: "/heron-uptime/",
    display: "standalone",
    background_color: "#f2f5ef",
    theme_color: "#f2f5ef",
    icons: [
      {
        src: "/heron-uptime/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/heron-uptime/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/heron-uptime/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
