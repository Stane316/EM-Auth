# Exécutions locales — Phase 6, préparation de baseline
[← Remonter au dossier parent — Product Management](../README.md)

- **Date d’exécution :** 2026-11-03 (UTC, date de session).
- **Commit du code testé :** `1b28d1521eec325160074d6408b692ec1356e012` (HEAD avant modifications documentaires Phase 6).
- **Environnement :** Node `v22.22.3`, npm `10.9.8`; `app/` dépendances installées avec `npm ci --no-audit --no-fund` depuis son lockfile. `bench/` n’a pas de dépendance à installer.
- **Contexte :** Docker indisponible. Les skips dont le motif indique l’intégration réelle sont conservés et ne valent pas réussite de ces intégrations. Aucun test navigateur, CI distante, opération métier, cible réelle ou acceptation n’a été effectué.
- **Nature :** journaux stdout/stderr complets des quatre commandes listées ci-dessous. Résultats de suites de référence, pas verdicts des 66 AC.

| Fichier | Commande / répertoire | Résultat |
|---|---|---|
| [`bench-npm-test.txt`](bench-npm-test.txt) | `npm test` depuis `bench/` | 17 tests; 16 pass, 0 fail, 1 skip (`T-10`, Docker indisponible); exit 0. |
| [`app-npm-test.txt`](app-npm-test.txt) | `npm test` depuis `app/` | 26; 24 pass, 0 fail, 2 skip (intégration réelle bloquée); exit 0. |
| [`app-test-s05.txt`](app-test-s05.txt) | `npm run test:s05` depuis `app/` | 51; 45 pass, 0 fail, 6 skip; exit 0. |
| [`app-test-s06.txt`](app-test-s06.txt) | `npm run test:s06` depuis `app/` | 71; 61 pass, 0 fail, 10 skip; exit 0. |

## SHA-256 des journaux

```text
5ee7ff3357b2a763f92421b237653dba8207bf87a64fef94b969cf484d89613d  app-npm-test.txt
a52dee7410fb2d9ddcefed02c82e11f5caea5e1dc0b0da7a1e82450ad6f32955  app-test-s05.txt
0faa5d156c27a6a2fc2d8722cf8c566f4422c835d5f575bef930d6b2a1711ca2  app-test-s06.txt
a494f336097215401382db660661a7e59550ebd5f78b975087b9314acbb37f1f  bench-npm-test.txt
```

Recalculer depuis ce répertoire avec `sha256sum *.txt` (ou `Get-FileHash *.txt -Algorithm SHA256` sous PowerShell). Les commandes/compteurs sont aussi consignés dans la stratégie; aucun rapport des phases historiques n’est présenté comme résultat de cette exécution.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Traces de sorties/tests conservées comme éléments historiques de vérification; leur présence ne rejoue pas l’essai et ne vaut pas acceptation.

### Fichiers présents
#### [`app-npm-test.txt`](app-npm-test.txt)

Transcription texte brute d’une commande ou d’un essai antérieur, conservée pour consulter ce qui a été rapporté. Elle ne prouve pas un nouveau test dans le checkout courant et doit être évaluée avec son contexte/date. Extrait : Command: npm test em-auth-app-synthetique@0.0.0 test.

#### [`app-test-s05.txt`](app-test-s05.txt)

Transcription texte brute d’une commande ou d’un essai antérieur, conservée pour consulter ce qui a été rapporté. Elle ne prouve pas un nouveau test dans le checkout courant et doit être évaluée avec son contexte/date. Extrait : Command: npm run test:s05 em-auth-app-synthetique@0.0.0 test:s05.

#### [`app-test-s06.txt`](app-test-s06.txt)

Transcription texte brute d’une commande ou d’un essai antérieur, conservée pour consulter ce qui a été rapporté. Elle ne prouve pas un nouveau test dans le checkout courant et doit être évaluée avec son contexte/date. Extrait : Command: npm run test:s06 em-auth-app-synthetique@0.0.0 test:s06.

#### [`bench-npm-test.txt`](bench-npm-test.txt)

Transcription texte brute d’une commande ou d’un essai antérieur, conservée pour consulter ce qui a été rapporté. Elle ne prouve pas un nouveau test dans le checkout courant et doit être évaluée avec son contexte/date. Extrait : Command: npm test Working directory: bench/ Node: v22.22.3.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->
