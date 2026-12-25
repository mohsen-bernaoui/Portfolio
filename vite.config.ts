import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { staticPage } from "./vite/static-page.ts"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticPage()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  // Vite does not type-check, so TypeScript errors do not fail the build.
  build: {
    sourcemap: true,
    rolldownOptions: {
      output: { comments: { legal: false } },
    },
  },
})