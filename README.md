# RideShare Mobile

Ky repository përmban aplikacionin Next.js për ushtrimin Java 3: tri karta, faqja e detajeve dhe faqja e kërkesës.

## Hapja e aplikacionit

```bash
cd aplikacioni
npm install
npm run dev
```

Pastaj hapni adresën e dhënë nga terminali, zakonisht http://localhost:3000.

## Testimi dhe build-i

```bash
cd aplikacioni
npm ci
npm test
npm run build
```

Testet në `tests/pranim.test.mjs` përdorin të dhëna fiktive dhe kontrollojnë pranimin
e vlefshëm, konfliktin kur vendi i fundit është zënë dhe refuzimin e një shoferi
pa leje.
