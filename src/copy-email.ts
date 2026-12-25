/** Shows the copy button where copying works, and confirms the copy on the button and to screen readers. */
export function enableCopyEmail() {
  const button = document.querySelector<HTMLButtonElement>("[data-copy]")
  const status = document.getElementById("copy-status")
  if (!button || !status || !navigator.clipboard) return

  const label = button.textContent
  let reset = 0
  button.hidden = false
  button.addEventListener("click", async () => {
    let message = "Address copied"
    try {
      await navigator.clipboard.writeText(button.dataset.copy!)
    } catch {
      message = "Copy failed, select it above"
    }
    button.textContent = status.textContent = message
    clearTimeout(reset)
    reset = window.setTimeout(() => {
      button.textContent = label
      status.textContent = ""
    }, 2500)
  })
}
