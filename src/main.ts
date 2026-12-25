import { inject } from "@vercel/analytics"
import "@fontsource-variable/archivo/wdth.css"
import { enableCopyEmail } from "./copy-email"
import { runFlowSignals } from "./flow-signal"
import "./index.css"

// The page arrives as HTML already and works without this file.
enableCopyEmail()
runFlowSignals()
inject()
