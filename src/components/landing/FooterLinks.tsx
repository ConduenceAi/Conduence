import Link from "next/link";

import { appUrls, contactEmail } from "@/lib/site";

const groups = [
  {
    label: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Launch app", href: appUrls.guest },
    ],
  },
  {
    label: "Learn",
    links: [
      { label: "What is Conduence", href: "/learn/what-is-conduence" },
      { label: "How agents trade", href: "/learn/how-conduence-agents-trade" },
      { label: "Risk limits", href: "/learn/risk-limits-and-capital" },
      { label: "All guides", href: "/learn" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "Talk to the founder", href: "/talk-to-founder" },
      { label: "Reading list", href: "/reading-list" },
      { label: "Contact", href: `mailto:${contactEmail}` },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy policy", href: appUrls.privacy },
      { label: "Terms of service", href: appUrls.terms },
    ],
  },
] as const;

const linkClass =
  "text-white/72 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none";

export function FooterLinks() {
  return (
    <nav
      aria-label="Footer"
      className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-x-6 gap-y-8 text-left text-[0.9rem] leading-relaxed [font-family:var(--font-ui),system-ui,sans-serif] sm:grid-cols-4"
    >
      {groups.map((group) => (
        <div key={group.label}>
          <p className="m-0 mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#48A8D0]">
            {group.label}
          </p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {group.links.map((link) => (
              <li key={link.href}>
                {link.href.startsWith("/") ? (
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
