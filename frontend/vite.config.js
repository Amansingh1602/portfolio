import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import Sitemap from "vite-plugin-sitemap";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		Sitemap({ hostname: "https://avijit07x.vercel.app" }),
	],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	build: {
		rollupOptions: {
			output: {
				manualChunks: {
					react: ["react", "react-dom", "react-router"],
					"radix-ui": [
						"@radix-ui/react-dialog",
						"@radix-ui/react-label",
						"@radix-ui/react-separator",
						"@radix-ui/react-slot",
						"lucide-react",
					],
					github: ["react-github-calendar"],
					animations: ["lenis", "motion"],
					utils: [
						"axios",
						"clsx",
						"class-variance-authority",
						"tailwind-merge",
						"zod",
						"@hookform/resolvers",
					],
					vercel: ["@vercel/analytics"],
				},
			},
		},
	},
});
