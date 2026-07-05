import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteLivePreview from "vite-live-preview";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: process.env.VITE_BASE_DIR || "/",
  resolve: {
    alias: {
      src: path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  },
  plugins: [
    react(),
    viteLivePreview({ debug: true }),
    tailwindcss(),
  ],
});