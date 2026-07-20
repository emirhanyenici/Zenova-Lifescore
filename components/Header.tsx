import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo.svg" alt="" width={32} height={32} priority className="rounded-lg" />
          <span className="font-display text-lg font-semibold tracking-tight text-text-primary">
            Zenova LifeScore
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-accent-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#download"
            className="rounded-full bg-accent-primary px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-primary/90"
          >
            Get the app
          </Link>
        </nav>
      </div>
    </header>
  );
}
