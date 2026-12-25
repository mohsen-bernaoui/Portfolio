/** Sends one signal through each project diagram, the first time most of it is on screen (see .flow in index.css). */
export function runFlowSignals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add("signal")
        observer.unobserve(target)
      }
    },
    { threshold: 0.7 },
  )
  document.querySelectorAll(".flow").forEach((flow) => observer.observe(flow))
}
