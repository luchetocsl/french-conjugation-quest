// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  // Served from GitHub Pages under /french-conjugation-quest/
  site: "https://luchetocsl.github.io",
  base: "/french-conjugation-quest/",
	integrations: [react(), tailwind()],
	vite: {
		resolve: {
			alias: {
				"@": new URL("./src", import.meta.url).pathname,
			},
		},
	},
});
