import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { navItems, site } from "@/app/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#060813] px-5 py-10 text-slate-400 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-5">
          <BrandMark />
          <p className="text-sm">© 2026 {site.legalName}. All rights reserved.</p>
        </div>

        <nav
          className="flex flex-wrap gap-x-5 gap-y-3 text-sm"
          aria-label="Footer navigation"
        >
          {navItems
            .filter((item) => ["Vision", "Company", "Support", "Privacy", "Contact"].includes(item.label))
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="space-y-1 text-sm lg:place-self-end lg:text-right">
          <p className="font-medium text-slate-200">{site.legalName}</p>
          <a
            href={site.mailto}
            className="break-all text-slate-400 transition hover:text-[#F5D36B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D36B]"
          >
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
