import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  css: {
    transformer: "postcss",
  },
  build: {
    cssMinify: "esbuild",
  },
  plugins: [react(), tailwindcss()],
});
