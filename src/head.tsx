import { profile } from "@/content/profile"
import type { Page } from "@/pages"

/** Title, link preview and structured data. Full addresses are left out when the site's own is unknown. */
export function Head({ page, siteUrl }: { page: Page; siteUrl?: string }) {
  const { path, title, description, schema } = page
  const data = { "@context": "https://schema.org", ...schema(siteUrl) }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content={path === "/" ? "profile" : "article"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {siteUrl && (
        <>
          <link rel="canonical" href={siteUrl + path} />
          <meta property="og:url" content={siteUrl + path} />
          <meta property="og:image" content={`${siteUrl}/og.jpg`} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={`${profile.name}, ${profile.role}`} />
        </>
      )}
      <meta name="twitter:card" content={siteUrl ? "summary_large_image" : "summary"} />
      {/* Assistants mostly find this file through a link, not by guessing its address. */}
      <link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
    </>
  )
}
