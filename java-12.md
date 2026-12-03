# Java 12 - Pranim i vlefshem dhe vende te sakta

## Zbatimi

- `POST /api/kerkesa/[id]/prano` pranon vetem ID numerike pozitive dhe e refuzon hyrjen e pavlefshme me `400` para se te beje ndryshim.
- Serveri e merr perdoruesin nga sesioni NextAuth dhe pronarin nga `udhetimet.shofer_id`; `roli`, `ownerId` dhe `vende` nga klienti nuk perdoren.
- Pranimi ekzekutohet ne SQL si nje ndryshim i lidhur: kerkesa bllokohet bashke me udhetimin, kontrollohen `ne_pritje` dhe `vende > 0`, pastaj ndryshohen statusi dhe vendet.
- SQL ka kusht `vende >= 0`; nese nuk ndryshohet rreshti, API kthen `409`, jo sukses.

## Provat reale

> Plotesoji keto fusha pas ekzekutimit me llogarite testuese. Mos vendos cookie, token ose `.env`.

### Rasti 1 - Pranim i vlefshem dhe perseritja

- Udhetimi: `________`; kerkesa: `K-________`
- Shoferi pronar: `________`; udhetari: `________`
- Vende para: `__`; pergjigjja e pare: `200`, statusi `pranuar`, vende pas: `__`
- Perseritja e se njejtes ID: `____`; statusi/vendet mbeten: `________`

### Rasti 2 - Refuzimi nga serveri

- Sesioni i provuar: `udhetar / pa hyrje / shofer tjeter`
- ID e perdorur: `K-________`; pergjigjja: `____`; mesazhi: `________`
- Vendet/statusi para dhe pas: `________ -> ________`
- Konfirmimi: kerkesa e pavlefshme dhe kerkesa nga perdoruesi i gabuar nuk ndryshuan databazen.

### Rasti 3 - Gara per vendin e fundit

- Udhetimi: `________`; vende fillestare: `1`
- Kerkesat: `K-________` dhe `K-________`
- Dy POST u nisën mbivendosur me `Promise.all` / dy dritare: `________`
- Pergjigjet: `________` dhe `________`
- Rezultati final nga databaza: vetem `1` `pranuar`, `0` vende; kerkesa tjeter `ne_pritje`.
- Rend i dyte (nese u provua): `________`

## Kufizime

Provat duhet te behen ne Neon me llogari testimi. Ky raport nuk pretendon rezultate qe nuk jane ekzekutuar; ploteso vlerat nga Network dhe SQL Editor.
