import { readFile, writeFile } from "node:fs/promises"
import { createServer, type Plugin, type ViteDevServer } from "vite"

type Site = { pages: { path: string; head: string; body: string }[]; files: Record<string, string> }
type Render = (siteUrl?: string) => Site

/** The live address, for link previews. Vercel provides its production domain; SITE_URL overrides it. */
function siteUrl() {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: domain } = process.env
  const url = SITE_URL ?? (domain && `https://${domain}`)
  return url && new URL(url).origin
}

const loadRender = async (server: ViteDevServer): Promise<Render> =>
  (await server.ssrLoadModule("/src/render.tsx")).render

const fill = (template: string, { head, body }: Site["pages"][number]) =>
  template.replace("<!--page-->", () => body).replace("<!--head-->", () => head)

/**
 * Renders the React pages to HTML, in both `vite dev` and `vite build`, using index.html as the template,
 * so visitors, crawlers and link previews get the content without running JavaScript.
 * Also writes the files in src/text-files.ts (robots.txt, llms.txt, sitemap.xml).
 */
export function staticPage(): Plugin {
  let devServer: ViteDevServer | undefined
  let render: Render
  let template = ""

  return {
    name: "static-page",
    // After bundling, so the hashed file names are known.
    enforce: "post",
    configureServer(server) {
      devServer = server
      server.middlewares.use(async (req, res, next) => {
        const file = req.url?.split("?")[0].slice(1) ?? ""
        if (!/^[\w-]+\.(txt|xml)$/.test(file)) return next()
        try {
          const { files } = (await loadRender(server))(siteUrl())
          if (!(file in files)) return next()
          res.setHeader("Content-Type", `${file.endsWith("xml") ? "application/xml" : "text/plain"}; charset=utf-8`)
          res.end(files[file])
        } catch (error) {
          next(error)
        }
      })
    },
    async buildStart() {
      if (devServer) return
      const server = await createServer({
        appType: "custom",
        server: { middlewareMode: true, hmr: false, ws: false },
      })
      try {
        render = await loadRender(server)
      } finally {
        await server.close()
      }
    },
    async transformIndexHtml(html, { bundle, originalUrl }) {
      if (devServer) {
        const path = originalUrl?.split(/[?#]/)[0].replace(/\/?$/, "/")
        const { pages } = (await loadRender(devServer))(siteUrl())
        return fill(html, pages.find((page) => page.path === path) ?? pages[0])
      }
      // Preload the latin font, so text does not reflow when it arrives late.
      const font = Object.keys(bundle ?? {}).find((file) => /-latin-wdth-normal-.*\.woff2$/.test(file))
      const preload = font ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${font}">` : ""
      template = html.replace("<!--head-->", () => `<!--head-->${preload}`)
      return fill(template, render(siteUrl()).pages[0])
    },
    async generateBundle() {
      const { pages, files } = render(siteUrl())
      for (const page of pages.slice(1)) {
        this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}index.html`, source: fill(template, page) })
      }
      for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: "asset", fileName, source })

      // Copies to read and commit. They never carry an address; the deployed ones above do.
      for (const [file, text] of Object.entries(render().files)) {
        const target = `public/${file}`
        if ((await readFile(target, "utf8").catch(() => "")) !== text) await writeFile(target, text)
      }
    },
    // Components only run on the server, so hot replacement cannot patch them: reload instead.
    handleHotUpdate({ file, server }) {
      if (/\/src\/.*\.tsx?$/.test(file)) server.ws.send({ type: "full-reload" })
    },
  }
}
