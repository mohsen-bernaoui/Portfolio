import { profile } from "@/content/profile"

// Full paths, because project pages show this header too.
const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  // Not sticky on very short screens (landscape phone, high zoom), where it would cover the page.
  return (
    <header className="progress relative top-0 z-10 border-b bg-background [@media(min-height:32rem)]:sticky">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2">
        {/* Hidden on phones, where the name is already the first heading and the row is needed for links. */}
        <a href="/#top" className="display hidden py-2 text-lg sm:block">
          {profile.name}
        </a>
        <nav aria-label="Sections" className="w-full sm:w-auto">
          <ul className="-mx-2 flex flex-wrap justify-between text-sm font-medium sm:justify-end">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="nav-link block px-2 py-2.5 sm:px-3">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
