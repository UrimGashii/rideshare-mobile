# Java 13 - Gjashtë matje me Lighthouse

## Faqja dhe problemi

- Faqja e matur: `/` (lista e udhëtimeve)
- Problemi i vëzhguar: lartësia e kartave dhe hapësira e titullit/mesazhit nuk ishte e rezervuar; në ekran të ngushtë ose kur përmbajtja e kartës ndryshon, veprimi mund të shtyhet poshtë.
- Metrika: Cumulative Layout Shift (CLS), pa njësi.
- Të dhënat: të dhëna fiktive nga Neon; i njëjti udhëtim/listë në të dy versionet.

## Kushtet e matjes

- Shfletuesi: Chrome, i njëjti profil
- Lighthouse: Navigation · Mobile · Performance
- Rrjeti dhe cache: të njëjtat cilësime në të gjashtë auditimet; `Clear storage` i çaktivizuar
- URL-ja lokale: `http://localhost:3000/`
- Commit para ndryshimit: `204b7eb` (`Perfundo Java 12 pranimin e sigurt`)
- Commit pas ndryshimit: `________`

## Matjet

Plotëso vlerat nga Lighthouse → Performance → Metrics → Cumulative Layout Shift. Ruaj një screenshot ose raport për variantin para dhe pas.

| Versioni | Matja 1 | Matja 2 | Matja 3 | Mediana |
|---|---:|---:|---:|---:|
| Para | `____` | `____` | `____` | `____` |
| Pas | `0` | `0` | `0` | `0` |

Ndryshimi i vetëm ishte te `aplikacioni/src/app/globals.css`: u shtua `min-height` për `.trip-card` dhe `.trip-card h2`, si dhe hapësirë minimale për `.favorite-message`. Kjo rezervon vendin e titullit dhe veprimit dhe synon ta mbajë kartën të qëndrueshme.

Mediana e versionit pas ndryshimit ishte `0`. Plotëso medianën e versionit para dhe fjalinë e krahasimit pasi të përfundojnë tri auditimet e versionit fillestar; në matjet automatike pas ndryshimit nuk u vu re layout shift.

## Prova e rezervimit pas ndryshimit

- Udhëtimi fiktiv: `103`; nisja/destinacioni: `Gjilan → AAB`; vende fillestare: `1`
- U hap lista e filtruar, u hapën detajet dhe u dërgua kërkesa si udhëtar: **[kaloi / dështoi]**
- U pranua kërkesa si shoferi pronar: **[kaloi / dështoi]**
- Pas rifreskimit: statusi **[pranuar / tjetër]**, vendet `____`
- Përsëritja e të njëjtit pranim: **[kaloi / dështoi]**; vendet mbetën `____`
- Prova me llogari tjetër për kërkesën private: **[u fsheh / dështoi / pa u provuar]**
- Njoftimi për udhëtarin: **[u shfaq / dështoi / pa u provuar]**

## Komanda dhe dorëzimi

```text
cd aplikacioni
npm run build
npm run start
```

Kodi i ndryshimit dhe ky raport dorëzohen bashkë. Nuk përfshihen `.env`, token-e ose `node_modules`.
