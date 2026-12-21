import { CONTACT } from "@/lib/data";

const LINKS = [
  ...(CONTACT.linkedin
    ? [{ label: "LinkedIn", href: CONTACT.linkedin, external: true }]
    : []),
  { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { label: "GitHub / iannzee", href: CONTACT.github, external: true },
  { label: "Resume (PDF)", href: CONTACT.resumePath, external: true },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-gunmetal bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="font-display mb-8 text-2xl font-light text-primary">静けさの中に、美しさがある <span className="text-base text-muted">— beauty in stillness, proof in the work.</span></p>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...("external" in link && link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-mono text-sm text-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-2 border-t border-gunmetal pt-6 font-mono text-[11px] text-muted sm:flex-row sm:justify-between">
          <span>
            <span className="text-secondary">STATUS:</span> OPEN TO ML/AI INTERNSHIPS{" "}
            <span className="mx-1 text-accent">·</span> HYDERABAD, INDIA
          </span>
          <span>© {new Date().getFullYear()} ZIYAN PATEL</span>
        </div>
      </div>
    </footer>
  );
}
