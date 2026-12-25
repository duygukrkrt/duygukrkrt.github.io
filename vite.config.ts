import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Kod, stil ve yazı tipleri tek bir index.html dosyasına paketlenir.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  define: { FOTO_VAR: JSON.stringify(existsSync(fileURLToPath(new URL("public/foto.jpg", import.meta.url)))) }
});
