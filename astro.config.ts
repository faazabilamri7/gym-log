import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://gym.istiqoomah.com",
  output: "static",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
