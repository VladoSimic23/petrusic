import type { ReferenceCity } from "../../sanity/lib/references";

type LocalPhoto = [file: number, width: number, height: number];

const LANDSCAPE = [1600, 900] as const;
const PORTRAIT = [900, 1600] as const;

function photos(
  folder: string,
  city: string,
  list: LocalPhoto[],
): ReferenceCity["gallery"] {
  return list.map(([file, width, height]) => ({
    _key: `${folder}-${file}`,
    src: `/reference/${folder}/${folder}-${String(file).padStart(2, "0")}.jpeg`,
    width,
    height,
    alt: `Stambena zgrada Petrušić gradnje – ${city}`,
    altEn: `Residential building by Petrušić gradnja – ${city}`,
  }));
}

const l = (file: number): LocalPhoto => [file, ...LANDSCAPE];
const p = (file: number): LocalPhoto => [file, ...PORTRAIT];

const ljubuskiGallery = photos("ljubuski", "Ljubuški", [
  l(4), p(2), l(1), l(3), l(6), p(5), l(8), l(9), p(7), l(10), l(11),
]);

const makarskaGallery = photos("makarska", "Makarska", [
  l(14), l(9), p(3), l(1), l(2), p(4), l(6), l(7), [20, 1465, 1600], l(8),
  l(10), l(11), p(5), l(12), l(13), l(15), [21, 1545, 1600], l(16), l(17),
  l(18), l(19),
]);

/**
 * Lokalne fotografije iz public/reference. Koriste se samo dok u Sanityju
 * ne postoji nijedan dokument „Reference – grad”.
 */
export const fallbackReferenceCities: ReferenceCity[] = [
  {
    _id: "local-ljubuski",
    city: "Ljubuški",
    cityEn: "Ljubuški",
    slug: "ljubuski",
    region: "Hercegovina",
    regionEn: "Herzegovina",
    intro:
      "U Ljubuškom smo gradili stambene zgrade za obitelji koje su ovdje pronašle svoj dom. Prostrani balkoni, svijetli stanovi i uređen okoliš s parkiralištem i zelenim površinama i danas čine mirno i ugodno mjesto za život.",
    introEn:
      "In Ljubuški we built residential buildings for families who have made their home here. Spacious balconies, bright apartments and landscaped surroundings with parking and green areas still make it a calm and pleasant place to live.",
    cover: ljubuskiGallery[0],
    gallery: ljubuskiGallery,
  },
  {
    _id: "local-makarska",
    city: "Makarska",
    cityEn: "Makarska",
    slug: "makarska",
    region: "Makarska rivijera",
    regionEn: "Makarska Riviera",
    intro:
      "U Makarskoj, podno Biokova i nadomak mora, gradili smo stambene i stambeno-poslovne zgrade koje se skladno uklapaju u mediteranski karakter grada. Poslovni prostori u prizemlju i stanovi s balkonima i lođama spajaju svakodnevni život i gradski ritam.",
    introEn:
      "In Makarska, at the foot of Biokovo and just minutes from the sea, we built residential and mixed-use buildings that blend into the Mediterranean character of the town. Ground-floor commercial spaces and apartments with balconies and loggias bring everyday life and the rhythm of the city together.",
    cover: makarskaGallery[0],
    gallery: makarskaGallery,
  },
];
