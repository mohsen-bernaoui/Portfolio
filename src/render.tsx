import { renderToStaticMarkup } from "react-dom/server"
import { Head } from "./head"
import { pages } from "./pages"
import { textFiles } from "./text-files"

export const render = (siteUrl?: string) => ({
  pages: pages.map((page) => ({
    path: page.path,
    head: renderToStaticMarkup(<Head page={page} siteUrl={siteUrl} />),
    body: renderToStaticMarkup(page.content),
  })),
  files: textFiles(siteUrl),
})
