# Petrušić gradnja

Monorepo s Next.js web stranicom i zasebnim Sanity Studiom.

## Struktura

- `front/my-app` — Next.js frontend
- `back/petrusic` — Sanity Studio i sheme sadržaja

Frontend i Studio imaju zasebne `package-lock.json` datoteke i instalacije. To omogućuje da se frontend na Vercelu gradi izravno iz `front/my-app`.

## Lokalni razvoj

Potrebni su Node.js 22.12 ili noviji i npm.

1. U korijenu repozitorija instaliraj ovisnosti:

   ```sh
   npm run install:all
   ```

2. Kopiraj `front/my-app/.env.example` u `front/my-app/.env.local` i po potrebi dopuni vrijednosti.

3. Pokreni aplikacije u odvojenim terminalima:

   ```sh
   npm run dev:web
   npm run dev:studio
   ```

Frontend je dostupan na `http://localhost:3000`, a Studio na adresi koju ispiše Sanity CLI.

## Korisne naredbe

```sh
npm run build:web
npm run build:studio
npm run lint:web
npm run typecheck:web
npm run typecheck:studio
```

## Produkcija — postojeći Vercel projekt

Koristi postojeći projekt na `petrusic.vercel.app`, povezan s GitHub repozitorijem.
U postavkama provjeri da je **Root Directory** `front/my-app` i da je framework
**Next.js**. Promjene se objavljuju nakon pusha na produkcijsku granu ili
ručnim redeploymentom.

U **Settings → Environment Variables** za **Production** provjeri ili dodaj:

| Varijabla | Vrijednost |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `rltga4eg` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.petrusicgradnja.com` |
| `SANITY_REVALIDATE_SECRET` | Duga nasumična tajna, jednaka tajni na Sanity webhooku |

`NEXT_PUBLIC_SITE_URL` postavi nakon povezivanja domene: koristi se za kanonske
adrese, sitemap i robots.txt. Nakon izmjene varijabli napravi novi production
deployment. Lokalno `NEXT_PUBLIC_SITE_URL` može ostati prazan.

Frontend čita objavljeni Sanity sadržaj bez tokena. Nemoj dodavati Sanity write
token u frontend. Prave tajne upiši samo u Vercel i Sanity, nikada u Git.

### Domena na Namecheapu

1. U postojećem Vercel projektu otvori **Settings → Domains** i dodaj
   `petrusicgradnja.com` i `www.petrusicgradnja.com`. Postavi preusmjeravanje
   s adrese bez `www` na `https://www.petrusicgradnja.com`.
2. Ako domena koristi Namecheap DNS, u Namecheapu otvori **Domain List →
   Manage → Advanced DNS**. Dodaj A zapis za host `@` i CNAME zapis za host `www`
   s vrijednostima koje Vercel prikaže za taj projekt. Ako su nameserveri kod
   drugog pružatelja, zapise postavi tamo.
3. Uskladi eventualne postojeće zapise koji se sukobljavaju, ali sačuvaj MX i
   druge zapise za e-mail. Pričekaj Vercelovu potvrdu DNS-a i HTTPS certifikata.
4. Postavi produkcijski `NEXT_PUBLIC_SITE_URL` kako je navedeno iznad i napravi
   redeployment. Provjeri obje domene, preusmjeravanje, `/robots.txt` i
   `/sitemap.xml`.

### Sanity webhook za osvježavanje sadržaja

U [Sanity Manageu](https://www.sanity.io/manage) za projekt `rltga4eg` provjeri
postojeći webhook ili ga dodaj nakon povezivanja domene:

- URL: `https://www.petrusicgradnja.com/api/revalidate`
- Dataset: `production`
- Metoda: `POST`
- Događaji: create, update i delete
- Secret: ista vrijednost kao `SANITY_REVALIDATE_SECRET` na Vercelu

Filtriranje može ostati prazno, a sadržaj zahtjeva u zadanoj JSON projekciji.
Ako webhook već postoji, ažuriraj ga umjesto stvaranja nepotrebnog duplikata.
Testiraj objavom izmjene u Studiju i provjeri isporuku u povijesti webhooka te
prikaz na stranici. Dohvat sadržaja koristi oznaku `sanity` za invalidaciju i
vremensko osvježavanje kao dodatnu zaštitu; prikaz u pregledniku može kratko
kasniti zbog cachea.

## Sanity Studio — backend

Postojeći Studio i sadržaj ostaju u zasebnom Sanity projektu. Povezivanje
domene frontenda ne zahtijeva ponovnu objavu Studija. Nakon promjene njegovih
shema ili konfiguracije Studio se može ponovno objaviti iz korijena repozitorija:

```sh
npm run deploy:studio
```

Po potrebi se prethodno prijavi u Sanity CLI. Studio koristi projekt i dataset
definirane u `back/petrusic/sanity.cli.ts`. Ako se Studio hosta na vlastitoj
domeni, u Sanity Manageu provjeri da je njegova adresa dopuštena u CORS
postavkama.

Prije commita provjeri `git status` i potvrdi da `.env.local`, `.env` i drugi
lokalni tajni podaci nisu među datotekama za commit.
