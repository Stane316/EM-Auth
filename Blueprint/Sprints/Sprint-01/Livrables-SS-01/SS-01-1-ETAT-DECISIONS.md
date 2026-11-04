# SS-01.1 — État de référence et décisions (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 01.1 — État initial et décisions
**Rédaction :** agent Arena (rôle : exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S., Directeur EM Consulting Bénin
**Statut :** revue documentaire exécutée ; aucune approbation nouvelle inventée ; aucun test produit exécuté.
**Mandat :** instruction utilisateur du 04-11-2026 (prompts 01.1→01.4) + [fiche SS-01-1](../SS-01-1-ETAT-ET-DECISIONS.md) + [README Sprint-01](../README.md).
**Référence active :** [cahier officiel v3](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) (SHA-256 `25c1e051…f1cf`) ; [notice de priorité](../../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md).

> Périmètre : réconcilier roadmap, gouvernance, P18, cahier et modèle ; dater et qualifier chaque décision. Aucun code, service, compte, dépense, accès client ni donnée réelle. Les chemins dépendant de ressources hors `Blueprint` sont signalés en §7 pour exportation future.

---

## 1. Sources consultées et statut porté

| Source (lien relatif) | Version / date | Statut porté par le fichier | Lecture |
|---|---|---|---|
| [ROADMAP.md](../../../Documentation/10-ROADMAP/ROADMAP.md) | 28-10-2026 | En-tête « PROPOSED, non approuvée, non exécutée » | Intégrale ; en-tête historique, validation postérieure rapportée (§3) |
| [GOUVERNANCE.md](../../../Documentation/10-ROADMAP/GOUVERNANCE.md) | 28-10-2026 | « aucun élément ci-dessous n'est approuvé » | Intégrale ; H01–H06, D01–D10, R01–R12, G0–G5 |
| [MVP_READINESS_REPORT.md (P18)](../../../Documentation/09-VALIDATION/MVP_READINESS_REPORT.md) | 1.0, 28-10-2026 | PROPOSED ; verdict **BLOCKED** cible + pilote | Intégrale |
| [DIRECTOR_DECISION_BRIEF.md](../../../Documentation/09-VALIDATION/DIRECTOR_DECISION_BRIEF.md) | 1.0, 28-10-2026 | PROPOSED ; DEC-22 **recommandé** | Intégrale |
| [Notice officielle](../../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) | 01-11-2026 | RÉFÉRENCE OFFICIELLE APPROUVÉE (confirmation utilisateur) | Intégrale |
| [Cahier officiel v3 (PDF)](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) | 3.0, 01-11-2026, 14 p. | Approuvé (rapporté) | Texte des 14 pages extrait et relu ; SHA-256 vérifié |
| [README Sprint-01](../README.md) | 1.0, 28-10-2026 | Plan proposé, non exécuté | Intégrale ; atteste roadmap validée + modèle reçu |
| Modèle éditorial MLOps | non daté | Reçu (rapporté) ; **fichier absent du dépôt** | Non copié ; provenance seule consignée (§7) |

**Contrôle d'intégrité du PDF :** SHA-256 `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` = valeur de la notice. Métadonnées : titre « Cahier des charges — EM AUTH », auteur ANIAMBOSSOU Stane, création 01-11-2026 18:28:19 +01, producteur LibreOffice 24.2. Mot-clé résiduel « MLOps … V2 » dans les métadonnées : sans effet sur le contenu (corps = EM AUTH v3.0) ; signalé comme éditorial, non corrigé.

## 2. Chronologie réconciliée

| Date | Événement | Source / preuve | Nature |
|---|---|---|---|
| 28-10-2026 | Recherche P01→P18, roadmap, gouvernance, matrices P13 (36 REQ/T13), plans des 12 sprints rédigés | En-têtes des fichiers (PROPOSED/RESEARCH) | Fait documentaire |
| 28-10-2026 | P18 rend son verdict **BLOCKED** (implémentation cible + pilote réel) | P18 §1 | Fait documentaire |
| Non précisée (≤ rédaction README S01) | **Roadmap validée explicitement par l'utilisateur** | README S01 §2 ; reconfirmé par l'utilisateur le 04-11 | Décision utilisateur rapportée ; date exacte non fournie |
| Non précisée | **Modèle éditorial MLOps reçu** (`uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md`) | README S01 §2 ; prompt 01.1 | Fait rapporté ; fichier hors dépôt |
| 01-11-2026 | Cahier officiel **v3.0** produit (métadonnées 18:28 +01) ; **approbation du directeur rapportée** par l'utilisateur | Notice ; métadonnées PDF | Décision rapportée ; date/support de la décision directeur non fournis |
| 03-11-2026 | Notice + repérage + révision des 12 prompts ; audit de transfert ; premier commit `219b91a` | [Audit-transfert/05](../../../Audit-transfert/05-JOURNAL-REVISION-PROMPTS-SPRINTS.md) ; git | Fait |
| 04-11-2026 | Validation de l'analyse exhaustive + directive commit/push ; **exécution documentaire S01 (01.1→01.4)** | Instruction utilisateur ; [directives](../../../Audit-reprise/00-DIRECTIVES-PROJET.md) | Décision utilisateur |

**Divergence chronologique réconciliée :** l'en-tête de `ROADMAP.md` (« PROPOSED, non approuvée ») et celui de `GOUVERNANCE.md` (« aucun élément … approuvé ») sont des instantanés d'avant validation, conservés inchangés. La validation de la roadmap est un événement utilisateur postérieur, attesté par le README S01 et reconfirmé le 04-11. Conformément à la notice, ces en-têtes historiques ne sont ni modifiés ni ignorés : ils décrivent l'état à la rédaction, pas l'état décisionnel actuel.

## 3. Tableau d'état réconcilié

| Élément | État actuel qualifié | Preuve / source | Ce que cela n'autorise pas |
|---|---|---|---|
| Roadmap | **Validée par l'utilisateur** | README S01 ; prompt 04-11 | Exécution d'aucun sprint ; aucune porte technique |
| Modèle éditorial MLOps | **Reçu** ; historique, non fonctionnel | README S01 ; prompt 01.2 | Aucune source métier MLOps transférée |
| Cahier des charges | **Officiel v3 approuvé** (rapporté) | Notice ; PDF ; prompt 04-11 | Exécution, test réussi, conformité, pilote, financement |
| Familles de stack | **Validées** par le PDF v3 (p. 8) | PDF §6.1 ; prompt 04-11 | Correctifs/digests exacts, moyens, portes : à vérifier |
| Correctifs / versions exactes | **À vérifier à l'implémentation** | PDF §6.1 (avis body-parser 28-10) | Aucun figeage implicite |
| Tests T13 / UXT14 / AT15 / OP17 | **NON EXÉCUTÉS** | REQUIREMENTS_TRACEABILITY ; P18 | Aucun PASS sans preuve |
| Client / application / budget | **Inconnus** | P18 ; DIRECTOR_DECISION_BRIEF | Aucun client, mandat ni chiffre inventé |
| P18 (cible + pilote) | **BLOCKED** (historique, non levé) | P18 §1 | Recherche/PoC autorisées restent distinctes |

## 4. Registre décisionnel S01 (nouveau, créé par la présente revue)

> Identifiants **S01-REV-xx** créés par cette revue, distincts des registres historiques D01–D10 (GOUVERNANCE) et DEC-01→22 (P18). Ils ne préjugent d'aucune approbation ; chaque décision n'est enregistrée que sur sa source réelle.

### 4.1 Décisions attestées (source identifiable)

| ID | Décision | Source / preuve | Portée | Date |
|---|---|---|---|---|
| S01-REV-01 | Roadmap validée par l'utilisateur | README S01 §2 ; prompt utilisateur 04-11 | Structure + estimations de planification ; pas d'exécution | rapportée ≤ 28-10 ; reconfirmée 04-11 |
| S01-REV-02 | Modèle éditorial reçu | README S01 §2 ; prompt 01.1 | Condition documentaire G0 ; modèle historique | non précisée |
| S01-REV-03 | Cahier officiel v3 approuvé | Notice (confirmation utilisateur 01-11) ; prompt 04-11 | Référence fonctionnelle/technique/organisationnelle unique | 01-11 (rapportée) |
| S01-REV-04 | Familles de stack validées | PDF v3 §6.1 ; prompt 04-11 | Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS/Express 5/openid-client 6, React 19/Vite, Debian/Compose/Nginx, Vitest/Playwright | 01-11 |
| S01-REV-05 | Directive commit + push couplés par implémentation | Instruction utilisateur 04-11 ; [directives](../../../Audit-reprise/00-DIRECTIVES-PROJET.md) | Livraison sur `arena/b6e9d1a0-em-auth` uniquement | 04-11 |
| S01-REV-06 | Exécution documentaire S01 (01.1→01.4) | Prompts utilisateur 04-11 | Revue documentaire ; ni code, ni test produit, ni service | 04-11 |

### 4.2 Propositions historiques (non décisions) et questions ouvertes

| Référence historique | Objet | Statut |
|---|---|---|
| D01 (GOUVERNANCE) | Périmètre B : une organisation, une application | PROPOSÉ ; cohérent avec PDF §5.1, non décidé au-delà |
| D02 (GOUVERNANCE) | Stack Keycloak/PostgreSQL/Node/React | PROPOSÉ à l'origine ; **familles désormais validées** par PDF v3 (S01-REV-04) |
| D03 (GOUVERNANCE) | Modèle de cahier + validation roadmap | Historiquement BLOQUANT ; **résolu** par modèle reçu + roadmap validée + cahier approuvé |
| D04–D10 (GOUVERNANCE) | Client, hébergement/budget, données, support, seuils, capacité, sauvegarde/prix | **Ouverts / bloquants** aux moments indiqués ; aucune réponse inventée |
| DEC-22 (P18) | Scénario de travail B2B une organisation/une app | **RECOMMANDÉ**, non approuvé |
| Options A–E (DIRECTOR_DECISION_BRIEF) | Renforcer l'existant / dédié / SaaS / passerelle / statu quo | Comparables ; aucun gagnant sans preuve |

## 5. Portes et jalons

- **G0 — condition documentaire satisfaite** : roadmap validée (S01-REV-01) + modèle reçu (S01-REV-02). La rédaction et la revue documentaire peuvent avancer.
- **G1 à G5 — non franchies** : cadre produit/ressources/stack exacte (G1), PoC synthétique (G2), pilote réel (G3), exploitation (G4), commercialisation (G5) exigent chacune leurs preuves et autorisations propres. Aucune n'est déduite de G0 ni de l'approbation du cahier.
- **J0 — non obtenu** : le jalon « feu vert » de la roadmap exige en plus « droits et périmètre décidés » ; ces décisions restent ouvertes (D04–D10). G0 satisfait ≠ J0 obtenu.
- **P18 BLOCKED** conservé historiquement pour la construction cible et le pilote ; ni supprimé ni levé par la présente revue.

## 6. Contrôles réellement réalisés

1. Lecture intégrale des 8 sources du §1 (ROADMAP, GOUVERNANCE, P18, DIRECTOR_DECISION_BRIEF, notice, PDF 14 p., README S01, fiche SS-01-1).
2. SHA-256 du PDF comparé à la notice : **identique**.
3. Métadonnées PDF relevées (titre, auteur, date, producteur, mot-clé résiduel signalé).
4. Décompte programmatique : 36 identifiants REQ-13 dans le PDF (formes groupées incluses), 36 REQ + 36 T13 dans les matrices P13 — tous complets, aucun manquant.
5. Somme des charges roadmap vérifiée : 194 A + 92 H = 286 h.
6. Absences confirmées : anciens DOCX/PDF, modèle MLOps, dossier `EM-AUTH` (tous hors dépôt / volontaires).
7. `git status` : aucun fichier préexistant modifié avant création des livrables.

**Aucun test produit exécuté ; aucun scénario T13 passé en PASS.** Les contrôles ci-dessus sont documentaires.

## 7. Chemins dépendant de ressources hors `Blueprint` (à signaler pour exportation)

| Ressource | Chemin d'origine | État | Traitement |
|---|---|---|---|
| Modèle éditorial MLOps | `/home/user/uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md` | Absent du dépôt (volontaire) | Provenance consignée ; non copié ; historique, non fonctionnel |
| Original transmis du cahier v3 | `/home/user/uploads/CAHIER_DES_CHARGES_EM_AUTHENTIFICATION_V3.pdf` | Absent du dépôt | Copie conforme dans `Blueprint/Documentation/` (SHA identique) |
| Anciens cahiers DOCX/PDF | `/home/user/Blueprint/Cahier-des-charges*.docx/pdf` | Absents (volontaire) | Liens historiques cassés signalés, non corrigés |
| Notice (chemins absolus cités) | `/home/user/Blueprint/Documentation/…` | Ancien workspace | Le lien relatif vers le PDF fonctionne dans le dépôt |

## 8. Réserves et transmission à 01.2

**Réserves :**
- Date exacte de validation de la roadmap et date/support de la décision du directeur non fournis : enregistrées comme rapportées, sans inventer de procès-verbal.
- Modèle MLOps absent du dépôt : contrôle éditorial direct impossible en 01.2 ; le modèle est de toute façon historique, non source fonctionnelle (prompt 01.2).
- Correctifs/digests exacts de la stack non figés : à vérifier à l'implémentation, pas dans S01.

**Points transmis à [01.2](SS-01-2-CAHIER-ECARTS.md) :**
1. Version de référence = PDF v3.0 (SHA vérifié) ; critères de contrôle à fixer avant vérification.
2. Divergences historiques à documenter sans modifier les sources : en-têtes ROADMAP/GOUVERNANCE, formulations « cahier non approuvé » des README/fiches SS, objet initial de SS-01-2 (rédiger un cahier) désormais couvert par le PDF approuvé.
3. Stack : familles validées ; correctifs à vérifier.
4. Modèle MLOps : historique, pas de transfert de faits/technologies MLOps.

**Bilan 01.1 :** état de référence daté et réconcilié ; 6 décisions attestées consignées avec source et portée ; propositions historiques et questions ouvertes séparées ; G0 satisfait, G1–G5 non franchies, J0 non obtenu, P18 BLOCKED conservé. Livrable soumis pour revue humaine ; aucune approbation attribuée à M. EDOH sans preuve.
