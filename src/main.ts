import { inject } from "@vercel/analytics"
import "@fontsource-variable/archivo/wdth.css"
import "./index.css"

// The page arrives as HTML already. The browser only needs styles and analytics.
inject()
