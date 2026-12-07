import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AktualnostArticleView } from "../../components/aktualnosti-content";
import {
  getAktualnosti,
  getAktualnostBySlug,
} from "../../../sanity/lib/aktualnosti";
import { siteUrl } from "../../site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const items = await getAktualnosti();
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getAktualnostBySlug(slug);
  if (!item) return { title: "Aktualnost nije pronađena | Petrušić gradnja" };
  return {
    title: `${item.title} | Petrušić gradnja`,
    description: item.excerpt,
    alternates: { canonical: `/aktualnosti/${item.slug}` },
    openGraph: {
      type: "article",
      siteName: "Petrušić gradnja",
      title: `${item.title} | Petrušić gradnja`,
      ...(item.excerpt && { description: item.excerpt }),
      url: new URL(`/aktualnosti/${item.slug}`, siteUrl).toString(),
      publishedTime: item.publishedAt,
      ...(item.image && { images: [item.image.src] }),
    },
  };
}

export default function AktualnostPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="news-article">
          <div
            className="project-detail__loading"
            aria-label="Učitavanje aktualnosti"
          />
        </main>
      }
    >
      <AktualnostContent params={params} />
    </Suspense>
  );
}

async function AktualnostContent({ params }: Props) {
  const { slug } = await params;
  const item = await getAktualnostBySlug(slug);
  if (!item) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    ...(item.excerpt && { description: item.excerpt }),
    datePublished: item.publishedAt,
    inLanguage: "hr",
    mainEntityOfPage: new URL(`/aktualnosti/${item.slug}`, siteUrl).toString(),
    ...(item.image && { image: [item.image.src] }),
    publisher: {
      "@type": "Organization",
      name: "Petrušić gradnja",
      url: siteUrl.toString(),
      logo: {
        "@type": "ImageObject",
        url: new URL("/logo.png", siteUrl).toString(),
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AktualnostArticleView item={item} />
    </>
  );
}