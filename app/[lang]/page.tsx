import { About } from "@/components/sections/about";
import { Architecture } from "@/components/sections/architecture";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { getDictionary, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { LangRedirect } from "@/components/lang-redirect";

type Params = { lang: Locale };

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export default async function LangPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;

  if (lang !== "es" && lang !== "en") {
    return notFound();
  }
  const dict = getDictionary(lang);
  return (
    <main className="min-h-screen">
      <LangRedirect currentLocale={lang} />
      <div className="portfolio">
        <Hero content={dict.hero} greeting={dict.about.title} english={lang === "en"} />
        <Projects content={dict.projects} locale={lang} />
        <About content={dict.about} />
        <Architecture content={dict.architecture} />
        <Contact content={dict.contact} availability={dict.hero.eyebrow} />
      </div>
    </main>
  );
}
