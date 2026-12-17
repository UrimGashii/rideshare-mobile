# Java 14 — Testimi, publikimi dhe kontrolli përfundimtar

## 1. Testet dhe build-i

Projekti përdor Next.js në dosjen `aplikacioni/`. Testet përdorin të dhëna fiktive
dhe nuk prekin databazën e publikimit.

| Rasti | Pritshmëria | Rezultati |
|---|---|---|
| Pranimi i vlefshëm: Dritoni pranon K2 në U7 me 1 vend | `200`, K2 `pranuar`, vendet `0` | Kaloi |
| K1 zë vendin e fundit, pastaj provohet K2 | `409`, K2 mbetet `ne_pritje`, vendet `0` | Kaloi |
| Beni nga U9 provon të pranojë K2 në U7 | `403`, K2 mbetet `ne_pritje`, vendet `1` | Kaloi |

Komandat:

```text
cd aplikacioni
npm ci
npm test
npm run build
```

Implementimi server-side te `src/lib/kerkesat.ts` kontrollon pronarin e
udhëtimit dhe përdor lock transaksional para uljes së vendeve. Gjatë provës
lokale nuk u përdorën të dhëna reale dhe nuk u publikua varianti i gabuar.

SHA i versionit të kontrolluar: `PLOTËSO PAS COMMIT-IT`

## 2. Demoja publike

- URL-ja e Vercel: `PLOTËSO URL-nË E VERCEL`
- Commit-i i publikuar: `PLOTËSO SHA-nË E DEPLOYMENT-IT`
- Pajisja dhe ora: `PLOTËSO PAS PROVËS NË TELEFON`
- Hapat: kërkohet një vend si Arta, pranohet K2 si Dritoni, rifreskohen të
  dy sesionet dhe krahasohen statusi `pranuar` dhe vendet `0`.
- Rezultati i rileximit: `PLOTËSO PAS PROVËS NË TELEFON`

## 3. Nisja lokale

Nga rrënja e repository-t:

```bash
cd aplikacioni
npm ci
npm run dev
```

Për build dhe start production:

```bash
npm run build
npm run start
```

Variablat private vendosen vetëm në `aplikacioni/.env.local` dhe nuk dorëzohen:
`DATABASE_URL`, `NEXTAUTH_SECRET`, `GITHUB_ID`, `GITHUB_SECRET`.
