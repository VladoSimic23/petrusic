# Next.js frontend

Ova aplikacija je frontend monorepoa. Za lokalni razvoj, GitHub i Vercel deployment pogledaj [upute u korijenskom README-u](../../README.md).

Za lokalni rad kopiraj `.env.example` u `.env.local` i instaliraj ovisnosti:

```sh
npm ci
npm run dev
```

Postavi `NEXT_PUBLIC_SITE_URL` na kanonski URL javne stranice, npr.
`https://www.example.com`. Na Vercelu se, ako varijabla nije postavljena,
koristi produkcijska domena projekta; lokalno je zadano `http://localhost:3000`.
Provjeri produkcijski URL prije objave sitemap-a i robots pravila.
