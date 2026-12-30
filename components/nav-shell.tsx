"use client";

import { Navbar } from "@/components/sections/navbar";
import { getDictionary } from "@/lib/i18n";
import { usePathname } from "next/navigation";

export function NavShell() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] === "en" ? "en" : "es";
  const { brand, links } = getDictionary(locale).nav;
  const content = {
    brand,
    links: links.map(link => link.href.startsWith("#")
      ? { ...link, href: `/${locale}${link.href}` }
      : link)
  };
  return <Navbar key={pathname} content={content} currentLocale={locale} />;
}
