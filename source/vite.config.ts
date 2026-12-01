import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative asset paths: the page may be served from a sub-path.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
