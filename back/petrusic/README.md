# Sanity Studio

Ovaj direktorij sadrži Sanity Studio i sheme sadržaja. Za monorepo postavke, GitHub i deployment pogledaj [upute u korijenskom README-u](../../README.md).

Za lokalni razvoj koristi Node.js 22.12 ili noviji. Globalna instalacija Sanity CLI-ja nije potrebna; npm skripte koriste lokalnu verziju iz projekta.

```sh
npm ci
npm run dev
```

Ako se pojavi `Cannot find native binding` ili se umjesto lokalnog pokrene globalni CLI, obnovi instalaciju iz ovog direktorija:

```sh
npm ci --include=optional
npm run dev
```

Zadrži `package-lock.json` kako bi se instalirale iste verzije ovisnosti.

Za objavu na Sanity hostingu koristi `npm run deploy` nakon prijave u Sanity CLI.
