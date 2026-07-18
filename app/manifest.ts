import type { MetadataRoute } from "next";
import { productConfig } from "@/config/product";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: productConfig.brand.fullName,
    short_name: productConfig.brand.name,
    description: productConfig.brand.description,
    start_url: "/",
    display: "standalone",
    background_color: productConfig.theme.background,
    theme_color: productConfig.theme.themeColor,
    lang: productConfig.defaultLocale,
    orientation: "any",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
