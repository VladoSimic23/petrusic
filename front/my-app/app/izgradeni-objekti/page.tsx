import type { Metadata } from "next";
import ReferencesArchive from "../components/references-archive";
import { getReferenceCities } from "../../sanity/lib/references";

export const metadata: Metadata = {
  title: "Reference | Petrušić gradnja",
  description:
    "Fotografije stambenih zgrada koje je izgradila Petrušić gradnja – više od 26 godina iskustva i domovi u kojima ljudi danas žive.",
  alternates: { canonical: "/izgradeni-objekti" },
};

export default async function ReferencesPage() {
  const cities = await getReferenceCities();
  return <ReferencesArchive cities={cities} />;
}
