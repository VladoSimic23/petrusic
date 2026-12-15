import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ReferenceCityView from "../../components/reference-city-view";
import {
  getReferenceCities,
  getReferenceCityBySlug,
} from "../../../sanity/lib/references";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const cities = await getReferenceCities();
  return cities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = await getReferenceCityBySlug(slug);
  if (!city) return { title: "Stranica nije pronađena | Petrušić gradnja" };

  return {
    title: city.seo?.title || `Reference – ${city.city} | Petrušić gradnja`,
    description:
      city.seo?.description ||
      city.intro ||
      `Fotografije stambenih zgrada koje je Petrušić gradnja izgradila u gradu ${city.city}.`,
    alternates: { canonical: `/izgradeni-objekti/${city.slug}` },
    openGraph: { images: [city.seo?.image || city.cover.src] },
  };
}

export default function ReferenceCityPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="project-detail">
          <div className="project-detail__loading" aria-label="Učitavanje" />
        </main>
      }
    >
      <CityContent params={params} />
    </Suspense>
  );
}

async function CityContent({ params }: PageProps) {
  const { slug } = await params;
  const cities = await getReferenceCities();
  const city = cities.find((item) => item.slug === slug);
  if (!city) notFound();

  return (
    <ReferenceCityView
      city={city}
      others={cities.filter((item) => item.slug !== slug)}
    />
  );
}
