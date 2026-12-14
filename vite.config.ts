import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Served on GitHub Pages at /uscisv1rf/.
  // When a custom domain is attached (public/CNAME), switch base to "/" in the same commit.
  base: "/uscisv1rf/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: {
    sourcemap: false,
  },
});
