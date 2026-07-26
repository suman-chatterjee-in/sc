import { Container } from "@/components/ui/Container";
import { NAV_LINKS } from "@/lib/data/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border border-t py-10">
      <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-text-faint text-sm">&copy; {year} Suman. All rights reserved.</p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-muted duration-base ease-editorial hover:text-accent text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
