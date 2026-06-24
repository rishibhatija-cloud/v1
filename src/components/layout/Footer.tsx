import { footerLinks, siteConfig } from "@/lib/content";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  const columns = [
    { title: "Company", links: footerLinks.company },
    { title: "Services", links: footerLinks.services },
    { title: "Resources", links: footerLinks.resources },
    { title: "Legal", links: footerLinks.legal },
  ];

  return (
    <footer id="contact" className="border-t border-[var(--border)] bg-[var(--surface-muted)]">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <a href="#" aria-label="NewsReach home">
              <BrandLogo size="lg" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#444444]">
              {siteConfig.description}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#111111]">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#444444] transition-colors hover:text-[#D71920]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-sm text-[#666666]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-[#666666]">{siteConfig.url}</p>
        </div>
      </div>
    </footer>
  );
}
