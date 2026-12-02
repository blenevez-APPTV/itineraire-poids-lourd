# ✅ TERMINÉ (2 déc. 2026) : alertes boîtier/vignette, résultats TollCalc gardés, mentions illimité/10 par mois.

# ▶ REPRENDRE ICI (2 décembre 2026, ~21h50)

## Demande en cours
Prévenir l'utilisateur quand un pays traversé exige une **vignette** (forfait à la durée) ou une inscription au péage pour camions.

## Déjà vérifié (règles TollCalc + sources officielles citées)
- **Lettonie** : vignette journalière obligatoire pour PL > 3,5 t depuis le 01/03/2026 (> 12 t, ≥ 4 essieux, Euro VI : 22 €/jour ; 2–3 essieux : 14 € ; 3,5–12 t : 10 €), sans TVA, sur A1–A15 et certaines routes P.
- **Royaume-Uni** : HGV Road User Levy, forfait journalier pour camions ≥ 12 t non immatriculés au UK (Euro 6 : > 38 t 9,67 £/jour, > 31 t 7,74 £, sinon 3,22 £) ; Dartford Crossing payant à part. Source GOV.UK, tarifs au 01/04/2026.
- **Roumanie** : plus de rovinieta pour les PL depuis le 01/10/2026 : péage au km TollRo (autoroutes plein tarif, routes nationales 50 %), billet de trajet / appli eTarife / boîtier. → alerte « péage à payer avant d'entrer », pas une vignette.
- **Lituanie** : pas de vignette ni de péage pour PL > 3,5 t (e-vignette seulement pour ≤ 3,5 t).

## Décision de l'utilisateur
- **Uniquement des camions (> 3,5 t)** : pas de vignettes « voitures / utilitaires » (AT, CH, CZ, SK, HU, SI, BG, RO ne concernent que ≤ 3,5 t).
- Pour les camions, l'alerte doit dire : boîtier / inscription obligatoire (AT GO-Box, DE Toll Collect, PL e-TOLL, HU HU-GO, CZ, SK, SI DarsGo, BE OBU Viapass, CH LSVA, RO TollRo, BG, DK, NL) + vraies vignettes camions (LV, GB).

## Reste à faire
1. Vérifier sur https://app.tollcalc.eu/rules?country=XX : EE (Estonie), SE (Suède), LU (Luxembourg), DK, BG, et les pays avec boîtier obligatoire (AT GO-Box, DE, PL e-TOLL, HU HU-GO, CZ, SK, SI DarsGo, BE OBU, CH LSVA) → l'alerte peut aussi dire « boîtier / inscription obligatoire ».
2. Coder dans `itineraire-poids-lourd.html` : une table `VIGNETTE = {LV:{...}, GB:{...}, RO:{...}, ...}` et, dans `render()`, une alerte en haut de « Pays traversés et restrictions » (et une ligne dans le coût : vignette × nombre de jours dans le pays si connu).
3. Copier vers `site-itineraire-pl/index.html`, tester (trajet passant par la Lettonie, ex. Varsovie → Riga), mettre en ligne via Chrome sur GitHub (https://github.com/blenevez-APPTV/itineraire-poids-lourd/upload/main : envoyer `site-itineraire-pl/index.html` + `sw.js` avec CACHE augmenté, « Commit directly to main »). Netlify est supprimé.

## Pièges
- Ne pas recopier la base TollCalc en entier (droit des bases de données) : seulement vérifier pays par pays et citer la source officielle.
- Mettre l'alerte aussi dans la version imprimable.
