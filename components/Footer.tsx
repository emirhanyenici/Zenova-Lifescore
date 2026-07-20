import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/delete-account", label: "Delete Account" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-bg-secondary">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm font-semibold text-text-primary">
          Zenova LifeScore
        </p>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary transition-colors hover:text-accent-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-text-tertiary">
          © {new Date().getFullYear()} Zenova LifeScore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
