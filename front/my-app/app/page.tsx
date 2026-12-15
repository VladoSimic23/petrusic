import type { Metadata } from "next";
import AboutSection from "./components/about-section";
import FaqSection from "./components/faq-section";
import Hero from "./components/hero";
import PageMotion from "./components/page-motion";
import InfoSection from "./components/info-section";
import LatestNewsSection from "./components/latest-news-section";
import ProjectsSection from "./components/projects-section";
import ReferencesSection from "./components/references-section";
import StandardKvalitetaSection from "./components/standard-kvaliteta-section";
import {
  aboutContent,
  faqContent,
  heroContent,
  infoSections,
  projectsContent,
  referencesContent,
  statsContent,
} from "./content/home";
import { getHomePage } from "../sanity/lib/home";
import { getAktualnosti } from "../sanity/lib/aktualnosti";
import { getReferenceCities } from "../sanity/lib/references";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();
  const { title, description, image } = page?.seo ?? {};

  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: "Petrušić gradnja",
      title: title ?? "Petrušić gradnja | Izgradnja i prodaja stambenih zgrada",
      description:
        description ??
        "Petrušić gradnja spaja 30 godina iskustva s kvalitetnom izgradnjom stambenih zgrada. Otkrijte aktualne projekte i stanove u prodaji.",
      url: "/",
      ...(image && { images: [image] }),
    },
  };
}

export default async function Page() {
  const [page, aktualnosti, cities] = await Promise.all([
    getHomePage(),
    getAktualnosti(),
    getReferenceCities(),
  ]);
  const referencesBlock = page?.references ?? referencesContent;
  const references = {
    ...referencesBlock,
    cities: (referencesBlock.cities.length ? referencesBlock.cities : cities).slice(0, 4),
  };

  return (
    <>
      <main>
        <PageMotion />
        <Hero {...(page?.hero ?? heroContent)} />
        <ProjectsSection {...(page?.projects ?? projectsContent)} />
        <AboutSection
          {...(page?.about ?? aboutContent)}
          stats={page?.stats ?? statsContent}
        />
        <ReferencesSection {...references} />
        <StandardKvalitetaSection content={page?.standardKvaliteta} />
        <LatestNewsSection
          content={page?.newsSection}
          items={
            page?.newsSection?.articles?.length
              ? page.newsSection.articles
              : aktualnosti.slice(0, 3)
          }
        />
        {infoSections.map((section, index) =>
          section.id === "novosti" ||
          (section.id === "arhiva" && references) ? null : (
            <InfoSection
              key={section.id}
              muted={index % 2 === 1}
              {...section}
            />
          ),
        )}
        <FaqSection {...(page?.faq ?? faqContent)} />
      </main>
    </>
  );
}
