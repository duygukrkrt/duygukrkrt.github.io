import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, runnerImport, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";

const yol = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// React bileşenlerini derleme sırasında HTML'e çevirir.
// Tarayıcıya JavaScript gönderilmez, içerik doğrudan HTML'dedir.
function onRender(): Plugin {
  return {
    name: "on-render",
    configureServer(server) {
      server.watcher.on("change", dosya => {
        if (/\.(tsx?|json)$/.test(dosya)) server.ws.send({ type: "full-reload" });
      });
    },
    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        const { module } = await runnerImport<typeof import("./src/render")>(yol("src/render.tsx"));
        const { head, sayfa } = module.render({
          dil: ctx.path.startsWith("/en") ? "en" : "tr",
          repolar: JSON.parse(readFileSync(yol("public/repolar.json"), "utf8")),
          foto: existsSync(yol("public/foto.jpg"))
        });
        return html.replace("<!--head-->", () => head).replace("<!--sayfa-->", () => sayfa);
      }
    }
  };
}

export default defineConfig({
  plugins: [onRender(), tailwindcss()],
  build: { rolldownOptions: { input: [yol("index.html"), yol("en/index.html")] } }
});
