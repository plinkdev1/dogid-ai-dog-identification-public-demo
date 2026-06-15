import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const { version } = JSON.parse(readFileSync("./package.json", "utf8"));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  define: {
    __SITE_VERSION__: JSON.stringify(version),
  },
  server: { port: 5200 },
  preview: { port: 5201 },
});
