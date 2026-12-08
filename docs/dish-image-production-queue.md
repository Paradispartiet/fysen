# Fysen – felles bildekø

Én redaksjonell rett-ID, ett godkjent motiv, gjenbruk i Matlyst, Matleksikon og menytreff der identiteten stemmer. Bildene er ikke bevis for en restaurants faktiske servering.

## Automatisk status

Fra repo-roten etter installasjon:

    pnpm --filter @fysen/web run images:queue
    pnpm --filter @fysen/web run images:queue --json

Køen beregnes ved hver kjøring fra hovedkatalogen, discovery-katalogen, den etiopiske Matlyst-utvidelsen, Matleksikonets artikkelmanifest, bildemanifestet og de eksplisitte aliasene i DishEditorialImage. Nye retter dukker opp uten manuell køregistrering. Testen inngår i ordinær web-CI. Rekkefølge: brutt bildereferanse, miniatyr uten storbilde, deretter manglende bilde; Matleksikonets artikkelrekkefølge prioriteres innen hver gruppe.

Statusene master, thumbnail, missing og broken gjelder GitHub-koden, ikke Vercel. Master krever en eksisterende separat fil og aktivert storbilde; eksisterende native-oppløsnings- og kildekrav testes fortsatt separat. Ingen tekstbasert gjetning av rettidentitet.

## Unngå dobbeltproduksjon

`scripts/dish-image-candidate-holds.json` (under apps/web) er et felles register over dokumenterte kandidater som må gjenfinnes før ny produksjon. Registrer rett-ID, kilde til dokumentasjonen og begrunnelse før en ny produksjon startes. Les alltid gjeldende hovedgren og åpne relevante bilde-PR-er; koordiner reservasjonen før flere tråder starter samtidig. Dette er ikke en atomisk lås for parallelle agenter.

JSON-rapporten beholder `queue` som alle uferdige rett-ID-er, og viser i tillegg `held` (gjenfinn/kontroller eksisterende kandidat) og `productionQueue` (mangler bilde og har ingen registrert reservasjon). Reparasjoner og miniatyr-oppgraderinger håndteres i den ordinære køen. En reservasjon er ikke bildebevis; den endrer ikke dekningsstatistikken, og blir automatisk inaktiv når en master er integrert. Ikke generer bare fordi en rett står i productionQueue: kontroller også uferdige PR-er, originalarkivet og andre samtidige produksjonsøkter. Fjern reservasjon kun etter dokumentert avklaring, eller behold den som historikk.

Kandidater fra #1349: 20 dokumenterte tidligere motiver, hvorav 13 fortsatt manglet registrert master ved kontroll 8. desember 2026. De 13 holdes tilbake mens originalene gjenfinnes. Relaterte, men ikke identiske varianter (f.eks. pozole rojo, döner/kebab i pita) krever egen identitetskontroll.

## Produksjon og publisering

- Sambar: avslutt opprinnelig serie på 44, kildearbeid i #1361.
- Nye retter: gjenbruk de dokumenterte kandidatene i #1349 når originalfilene er tilgjengelige og kontrollert. Dokumenterte kandidatbilder som ikke finnes i aktivt manifest, telles fortsatt som manglende i dekningsstatistikken, men holdes utenfor nyproduksjonslisten hvis de er registrert.
- Behold original og separat 512px AVIF, svart bakgrunn, nøyaktig variant og synlig kreditering i detaljvisningen. Illustrasjoner merkes som illustrasjoner. Ikke oppskaler for å oppfylle native-krav.
- Det opprinnelige 44-motiversgalleriet er en egen kuratert visning. Nye rettbilder må få en kontrollert utvidelse av det eksisterende bilderegisteret og galleri-/bevaringstestene; denne køendringen aktiverer ingen bilder og endrer ikke 44-grensen.
- Ferdige bildeendringer bygges og testes i GitHub; Vercel-publisering håndteres samlet i #1206 innen eksisterende gratis kvote. Ingen workflow- eller databaseendring i denne PR-en.
