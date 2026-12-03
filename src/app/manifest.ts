import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FitTrack",
    short_name: "FitTrack",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#082f26",
    theme_color: "#082f26",
    icons: [192, 512].map(size => ({
      src: `/fittrack-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
