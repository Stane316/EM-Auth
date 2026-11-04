# SS-01.2 — Cahier officiel v3 : revue et rapport d'écarts (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 01.2 — Cahier et cohérence
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** revue documentaire exécutée ; **aucun nouveau cahier rédigé ; PDF approuvé non modifié** ; aucun test produit exécuté.
**Mandat :** prompt 01.2 révisé (03-11) + [fiche SS-01-2](../SS-01-2-CAHIER-ET-COHERENCE.md) ; résultats de [01.1](SS-01-1-ETAT-DECISIONS.md).
**Version revue :** [cahier officiel v3.0](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), 01-11-2026, 14 pages, SHA-256 `25c1e051…f1cf`.

> Le prompt 01.2 révisé prime sur l'objet initial de la fiche (qui envisageait de produire une version à soumettre) : le cahier officiel v3 est déjà approuvé ; la présente revue **vérifie et signale les écarts dans un rapport séparé**, sans rédiger de nouveau cahier ni modifier le PDF. Toute évolution importante exigera une proposition distincte et une nouvelle validation explicite (notice officielle).

---

## 1. Critères de contrôle fixés AVANT vérification

| ID | Critère | Attendu |
|---|---|---|
| C1 | Intégrité et version | SHA-256 = notice ; 14 pages ; v3.0 du 01-11-2026 |
| C2 | Identité du document | Auteur ANIAMBOSSOU Stane ; destinataire M. EDOH ; domaine authentification/gestion des accès |
| C3 | Structure | Sections 1–12 + annexes A/B ; sommaire cohérent avec le corps |
| C4 | Exigences | 36 REQ-13-01→36 (formes groupées incluses), 13 modules M01–M13, chacune rattachée à un scénario T13 |
| C5 | Stack | Familles §6.1 ; mention « versions corrigées/digests à l'implémentation » + avis body-parser 28-10 |
| C6 | Périmètre / exclusions | 1 organisation + 1 app web interne ; exclus SAML/SCIM/facturation/multi-org/hors-ligne/HA |
| C7 | Critères de réussite | §11 prévisionnels, non résultats ; seuils liés aux premières mesures du banc |
| C8 | Planning | 12 sprints, 24–36 semaines, ~286 h ; S01–S06 local, S07+ devis |
| C9 | Notice de priorité | Règle PDF > antérieur ; approbation ≠ autorisation ; pas de modification silencieuse |
| C10 | Discipline de revue | Aucun nouveau cahier ; PDF non modifié ; modèle MLOps historique, non fonctionnel |

## 2. Vérification du cahier officiel v3 (résultats)

| Critère | Résultat | Preuve / observation |
|---|---|---|
| C1 | **Satisfait** | SHA-256 identique à la notice ; 14 pages ; v3.0, 01-11-2026 (p. 1 + métadonnées création 01-11 18:28 +01) |
| C2 | **Satisfait** | p. 1 : rédacteur ANIAMBOSSOU Stane, destinataire M. EDOH Agnitè Maxim W. S., Directeur EM Consulting Bénin |
| C3 | **Satisfait** | Sommaire p. 2 = sections 1–12 + annexes A (glossaire) / B (références) ; corps correspondant |
| C4 | **Satisfait** | 36 identifiants REQ-13 relevés par extraction (p. 6–8) ; §5.2 « 36 exigences … chacune associée à un scénario T13-xx » ; §8.2 idem ; 13 modules M01–M13 |
| C5 | **Satisfait** | §6.1 : Keycloak 26.x, PostgreSQL 18.x, Node.js 24 LTS/TypeScript/Express 5/openid-client 6, React 19/Vite, Debian/OCI/Compose/Nginx/HTTPS, Vitest/Playwright ; mention explicite versions corrigées + digest à l'implémentation ; avis Express/body-parser 28-10-2026 cité |
| C6 | **Satisfait** | §4.4 + §5.1 : première tranche 1 organisation/1 app ; exclus SAML, SCIM, facturation automatisée, multi-org, hors-ligne, haute disponibilité |
| C7 | **Satisfait** | §11 : « cibles prévisionnelles … confirmées ou ajustées par les résultats mesurés » ; plusieurs seuils « volontairement liés aux premières mesures du banc » |
| C8 | **Satisfait** | §10 : 12 sprints, 24–36 semaines hors attentes, ~286 h ; §10.2 : S01–S06 ressources locales, S07+ devis |
| C9 | **Satisfait** | Notice lue : priorité PDF, signalement des divergences, approbation ≠ exécution/test/conformité/pilote/financement |
| C10 | **Satisfait** | Aucun cahier créé ; PDF non modifié (SHA inchangé après revue) ; modèle MLOps traité comme historique (§4) |

**Chaîne de cohérence interne vérifiée :** contexte (§2) → objectifs (§3) → solution (§4) → périmètre + 36 exigences (§5) → outils (§6) → architecture (§7) → méthodologie test-first (§8) → sécurité/données (§9) → planning (§10) → critères (§11) → conclusion (§12). Responsabilités de l'application explicites (§4.1 : « l'application métier conserve la responsabilité de ses droits et vérifie chaque requête côté ressource ») ; aucune promesse hors-ligne (§4.4).

**Note de présentation (non écart) :** le PDF regroupe certaines exigences dans ses tableaux (REQ-13-22/23, 24/25, 26/27, 28/29, 30/31, 32/33) tout en affirmant 36 exigences individuelles chacune rattachée à un T13. Les matrices P13 détaillent bien les 36 individuellement : cohérent, le PDF « reprenant l'essentiel » (§5.2).

## 3. Vérification de la notice officielle

Lue intégralement. Elle enregistre la confirmation utilisateur du 01-11 sans inventer de procès-verbal ni signature ; fixe la priorité du PDF, l'interdiction de modification silencieuse, et la séparation approbation / autorisations d'action. Le lien relatif vers le PDF fonctionne dans le dépôt. Les chemins absolus cités (`/home/user/Blueprint/…`, `/home/user/uploads/…`) décrivent l'ancien workspace : signalés, non bloquants.

## 4. Modèle éditorial MLOps — historique, non fonctionnel

Le modèle `uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md` est **reçu** (01.1, S01-REV-02) mais **absent du dépôt** et hors `Blueprint`. Conformément au prompt 01.2 révisé, il est **historique et éditorial, pas une source fonctionnelle** : aucun fait, jeu de données, rôle ni technologie MLOps n'est transféré dans EM AUTH. Contrôle éditorial direct impossible (fichier absent) ; signalé comme réserve, sans bloquer la revue du cahier officiel qui, lui, est présent et vérifié. Le mot-clé résiduel « MLOps … V2 » dans les métadonnées du PDF (constaté en 01.1) est un reste éditorial sans effet sur le contenu EM AUTH v3.0.

## 5. Rapport d'écarts (séparé, sans correction des sources)

> Identifiants **EC-S01-xx** créés par cette revue. Gravité : **H** = historique/statut (couvert par la notice), **S** = structurel/absence volontaire, **E** = éditorial, **T** = technique à vérifier à l'implémentation. Aucun écart ci-dessous ne justifie de modifier le PDF approuvé ni de rédiger un nouveau cahier.

| ID | Emplacement | Écart | Source qui prime | Gravité | Traitement | Statut |
|---|---|---|---|---|---|---|
| EC-S01-01 | [ROADMAP.md](../../../Documentation/10-ROADMAP/ROADMAP.md) en-tête | « PROPOSED, non approuvée » alors que la roadmap est validée par l'utilisateur | README S01 + prompt 04-11 (01.1) | H | Signaler ; en-tête historique conservé inchangé | Consigné |
| EC-S01-02 | [GOUVERNANCE.md](../../../Documentation/10-ROADMAP/GOUVERNANCE.md) en-tête + D02 | « aucun élément approuvé » / stack « PROPOSÉ » alors que les familles de stack sont validées | PDF v3 §6.1 (S01-REV-04) | H | Signaler ; D02 familles validées, versions exactes à vérifier | Consigné |
| EC-S01-03 | README + fiches SS des 12 sprints | « cahier soumis, non approuvé » / « stack recommandée à confirmer » | Notice + PDF v3 approuvé | H | Couvert par la notice de priorité présente dans les 12 PROMPTS | Consigné |
| EC-S01-04 | [SS-01-2 (fiche)](../SS-01-2-CAHIER-ET-COHERENCE.md) objet initial | Envisage de produire une version de cahier à soumettre | Prompt 01.2 révisé : ne pas rédiger de nouveau cahier | H | La présente revue s'y substitue ; aucune version créée | Consigné |
| EC-S01-05 | [INDEX.md](../../../Documentation/INDEX.md) / [README Documentation](../../../Documentation/README.md) | Mentions d'octobre « sans budget ni stack validée » | PDF v3 (stack validée) ; budget toujours ouvert | H | Historique ; budget reste réellement inconnu | Consigné |
| EC-S01-06 | Liens `../../../EM-AUTH/...` des sprints | Cible structurellement absente (corpus transféré sous `Blueprint/Documentation/`) | Arborescence réelle du dépôt | S | Absence volontaire ; signaler sans corriger | Consigné |
| EC-S01-07 | Liens `../../Cahier-des-charges-modele.docx/pdf` | Anciens cahiers absents du dépôt | Décision utilisateur (absences volontaires) | S | Signaler sans corriger ni demander les pièces | Consigné |
| EC-S01-08 | Modèle MLOps `/home/user/uploads/…` | Hors `Blueprint`, absent | Prompt 01.2 (historique) | S | Provenance consignée en 01.1 §7 ; non copié | Consigné |
| EC-S01-09 | Métadonnées PDF (mot-clé) | Reste « MLOps … V2 » | Contenu du PDF = EM AUTH v3.0 | E | Signalé ; ne pas modifier le PDF approuvé | Consigné |
| EC-S01-10 | PDF §6.1 / annexe B | Avis body-parser 28-10-2026 : version corrigée + dépendance résolue à vérifier | PDF v3 (exigence de vérification) | T | À vérifier à l'implémentation (S03/S07), pas dans S01 | Ouvert (futur) |
| EC-S01-11 | PDF §6.1 | Versions corrigées et digests exacts non figés | PDF v3 (« fixées à l'implémentation ») | T | Vérification au moment de l'usage, sous autorisation | Ouvert (futur) |

**Aucun écart bloquant sur le cahier officiel lui-même** : le PDF v3 est intègre, complet et cohérent. Les écarts H/S/E concernent des documents historiques ou des absences volontaires ; les écarts T sont des vérifications futures normales, non des défauts du cahier.

## 6. Approbation communiquée vs décisions/autorisations encore absentes

| Déjà communiqué (attesté) | Encore absent (à ne pas inventer) |
|---|---|
| Cahier v3 approuvé (référence active) | Autorisation d'exécuter un sprint technique |
| Familles de stack validées | Correctifs/digests exacts figés |
| Roadmap validée ; modèle reçu | G1–G5 ; J0 (droits + périmètre décidés) |
| Directive commit/push (livraison) | Client/application, budget, hébergeur, opérateurs |
| Exécution documentaire S01 | Tests exécutés, conformité, pilote, contrat, financement |

## 7. Contrôles réellement réalisés

1. Critères C1–C10 fixés **avant** vérification (§1), puis appliqués (§2).
2. Extraction et relecture du texte des 14 pages du PDF ; SHA-256 vérifié avant et après revue (inchangé).
3. Décompte programmatique des 36 REQ-13 (formes groupées `REQ-13-xx/yy` incluses) : aucun manquant.
4. Lecture intégrale de la notice ; vérification du lien relatif vers le PDF.
5. Comparaison de la chaîne contexte→objectifs→périmètre→exigences→critères→architecture→risques→jalons/coûts.
6. Aucun nouveau cahier créé ; aucun fichier préexistant modifié ; `git status` limité aux nouveaux livrables.

**Aucun test produit exécuté.** La revue est documentaire et éditoriale ; elle ne prouve ni fonctionnement, ni conformité, ni accessibilité.

## 8. Réserves et transmission à 01.3

**Réserves :**
- Modèle MLOps absent : contrôle éditorial direct non réalisé (historique, non fonctionnel de toute façon).
- Figures 1–3 du PDF non analysées visuellement (Descriptions textuelles p. 4, 9 et 11 exploitées) ; pas d'interprétation graphique inventée.
- Décision du directeur : date et support non fournis ; approbation enregistrée comme rapportée.

**Transmis à [01.3](SS-01-3-MATRICE-EXIGENCES.md) :**
1. Version de référence exacte : **PDF v3.0**, SHA `25c1e051…f1cf`, 36 exigences REQ-13-01→36 / T13.
2. Écarts EC-S01-01→11 (H/S/E/T) ; aucun bloquant sur le cahier.
3. Points de vigilance sémantique pour la matrice : récupération (08/09), privilèges (05), OIDC (16), retrait par cible (11–13), restauration (26/27), protection des données (24/25), jetons (36).
4. Seuils du §11 prévisionnels : à traiter comme À DÉFINIR, non comme valeurs approuvées.

**Bilan 01.2 :** cahier officiel v3 vérifié satisfaisant sur les 10 critères ; 11 écarts documentés sans modification des sources ; approbation distinguée des autorisations absentes ; aucun nouveau cahier rédigé. Livrable soumis pour revue humaine.
