import { resumes } from "@/content/profile"

/** Used in the opening and in the contact section. */
export function ResumeLinks() {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-field-muted">Download my resume (PDF)</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-1">
        {resumes.map(({ label, file }) => (
          <li key={file}>
            <a href={`/resumes/${file}`} download className="link inline-block py-1.5">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
