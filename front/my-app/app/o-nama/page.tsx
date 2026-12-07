import type { Metadata } from "next";
import AboutPageContentView from "../components/about-page-content";
import { getAboutPage } from "../../sanity/lib/about";
import { siteUrl } from "../site";

function structuredAddress(value: string) {
  const [streetAddress, localityAndPostalCode, country] = value
    .split(",")
    .map((part) => part.trim());
  const localityMatch = localityAndPostalCode?.match(/^(\d{4,6})\s+(.+)$/);
  const addressLocality = localityMatch?.[2] ?? localityAndPostalCode;

  if (!streetAddress || !addressLocality) return value;

  const countryCode = /^(bih|bosna i hercegovina|bosnia and herzegovina)$/i.test(
    country ?? "",
  )
    ? "BA"
    : /^(hrvatska|croatia)$/i.test(country ?? "")
      ? "HR"
      : undefined;

  return {
    "@type": "PostalAddress",
    streetAddress,
    ...(localityMatch && { postalCode: localityMatch[1] }),
    addressLocality,
    ...(countryCode && { addressCountry: countryCode }),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { seo, heading, lead } = await getAboutPage();

  return {
    title: seo.title ?? "O nama | Petrušić gradnja",
    description: seo.description ?? lead ?? heading,
    alternates: { canonical: "/o-nama" },
    ...(seo.image && { openGraph: { images: [seo.image] } }),
  };
}

export default async function AboutPage() {
  const about = await getAboutPage();
  const { company } = about;
  const foundingYear = company.founded.match(/\b(?:19|20)\d{2}\b/)?.[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.name,
    url: siteUrl.toString(),
    logo: new URL("/logo.png", siteUrl).toString(),
    ...(foundingYear && { foundingDate: foundingYear }),
    address: structuredAddress(company.headquarters),
    vatID: company.vat,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPageContentView about={about} />
    </>
  );
}
