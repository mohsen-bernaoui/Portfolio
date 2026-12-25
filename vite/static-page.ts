import { createServer, type Plugin, type ViteDevServer } from "vite"

/**
 * Renders the React page into index.html, in both `vite dev` and `vite build`,
 * so visitors, crawlers and link previews get the content without running JavaScript.
 */
export function staticPage(): Plugin {
  let devServer: ViteDevServer | undefined

  return {
    name: "static-page",
    // After bundling, so the hashed font file name is known.
    enforce: "post",
    configureServer(server) {
      devServer = server
    },
    async transformIndexHtml(html, { bundle }) {
      const server =
        devServer ?? (await createServer({ appType: "custom", server: { middlewareMode: true, hmr: false, ws: false } }))
      try {
        const { render } = await server.ssrLoadModule("/src/render.tsx")
        // Preload the latin font in builds, so text does not reflow when it arrives late.
        const font = Object.keys(bundle ?? {}).find((file) => /-latin-wdth-normal-.*\.woff2$/.test(file))
        const preload = font ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${font}">` : ""
        return html.replace("<!--page-->", () => render()).replace("</head>", () => `${preload}</head>`)
      } finally {
        if (!devServer) await server.close()
      }
    },
    // Components only run on the server, so hot replacement cannot patch them: reload instead.
    handleHotUpdate({ file, server }) {
      if (/\/src\/.*\.tsx?$/.test(file)) server.ws.send({ type: "full-reload" })
    },
  }
}
