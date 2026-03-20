import Link from "next/link";
import { Container } from "@/components/layout/container";
import { siteConfig, siteNavigation } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#050816]/70 backdrop-blur-xl">
      <Container className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 font-mono text-sm font-medium tracking-[0.28em] text-sky-100">
            PS
          </span>
          <div>
            <p className="text-sm font-semibold tracking-[-0.02em] text-slate-50">
              {siteConfig.name}
            </p>
            <p className="text-sm text-slate-400">{siteConfig.role}</p>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-2 text-sm text-slate-300"
        >
          {siteNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10 hover:text-slate-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
