import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Tüm site tek bir index.html dosyasına paketlenir.
export default defineConfig({ base: './', plugins: [react(), tailwindcss(), viteSingleFile()] })
