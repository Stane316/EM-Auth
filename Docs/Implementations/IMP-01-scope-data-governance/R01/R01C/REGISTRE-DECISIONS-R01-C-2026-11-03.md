# R01-C — Registre de décisions, inconnues et escalades

**Date de revue :** 2026-11-03 UTC

**Checkout :** `4ce7cc6aece1749bf8509f739e719c7c51327955`

**Statut du registre :** préparation documentaire; aucun propriétaire ou approbateur client nommé dans les sources examinées. Ce document ne remplace pas un registre canonique et ne prend pas de décision d’autorité.

## 1. État par AC — implémentation distincte de l’acceptation

| AC | Formulation canonique (backlog) | Statut d’implémentation source | Verdict courant source | Acceptation source | Résultat de cette revue et limite |
|---|---|---|---|---|---|
| AC-US023-01 | Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés. | `NON COMMENCÉE` dans `STORY_STATUS_REGISTER.csv` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Revue statique et préparation de matrice sur le labo synthétique uniquement. Aucun flux client ou propriétaire n’est établi; AC réel non vérifié. |
| AC-US023-02 | Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé. | `NON COMMENCÉE` dans `STORY_STATUS_REGISTER.csv` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | La règle d’arrêt est conservée dans cette préparation; aucune utilisation de données réelles n’a eu lieu. L’escalade vers une personne compétente ne peut être exécutée tant que cette autorité et un canal mandaté ne sont pas identifiés. |

Les deux formulations ont été comparées au backlog, au crosswalk AC→IMP, à la trace Phase 5 et au registre de statut; aucun écart textuel observé. Les statuts canoniques n’ont pas été modifiés. Cette revue documentaire ne constitue ni un test produit `PASS`, ni une décision d’acceptation.

## 2. Registre des décisions et inconnues

| ID | Sujet / question à soumettre | Fait actuellement sourcé | Statut | Autorité attendue (non nommée) | Porte et action sûre en attendant |
|---|---|---|---|---|---|
| D-01 | Quelle est la cible (application/service, version, environnement) et quelle frontière de traitement est mandatée? | Le baseline décrit seulement une hypothèse de travail générique; aucun client/app réelle n’est nommée. Le R01-B fourni est une cartographie du labo synthétique. | **INCONNU / BLOCKED** | Mandataire/propriétaire de la cible, à désigner par le projet | N’étendre aucune route ou fixture à une cible réelle; demander la désignation via canal autorisé avant tout inventaire réel. |
| D-02 | Qui approuve le flux et assume les responsabilités métier, techniques et de données? | IMP-01 dit propriétaire et décideur non identifiés; les acteurs de baseline sont conceptuels. | **BLOCKED** | Propriétaire du produit/service et autorité de gouvernance désignés | Ne pas attribuer de noms/rôles aux acteurs de code; aucune collecte réelle. |
| D-03 | Quelle finalité précise est autorisée pour chaque activité et champ? | US-023 exige la documentation; les fixtures et commentaires expliquent l’usage du labo uniquement. | **INCONNU / BLOCKED** | Responsable compétent de traitement et décideur autorisé, à identifier | Laisser « nécessité à confirmer » dans la matrice; ne pas dériver de finalité juridique du code ni des exigences seules. |
| D-04 | Quelles catégories/champs sont indispensables, facultatifs ou exclus pour chaque finalité? | Champs techniques de session/claims/WebAuthn et exemples existent dans le labo; aucun schéma client ou validation de nécessité observé. | **INCONNU** | Owner fonctionnel/données et responsable de traitement, à désigner | Conserver les catégories comme candidates techniques; n’importer aucun champ réel, ne pas affirmer une liste exhaustive. |
| D-05 | Qui est destinataire à chaque étape et dans quel rôle (application, BFF, IdP, support, authentificateur, hébergeur, sauvegardes/journaux)? | Le code nomme des composants locaux et un Keycloak de labo. Aucun destinataire organisationnel, sous-traitant ou fournisseur réel n’est désigné. | **INCONNU / BLOCKED** | Autorité d’architecture/contrats et responsables concernés, à désigner | Ne pas appeler un composant local « sous-traitant »; tout transfert réel reste bloqué tant que rôle et destination ne sont pas qualifiés. |
| D-06 | Quels lieux/régions et transferts s’appliquent aux composants, copies, sauvegardes et fournisseur d’authentificateur? | Banc local documenté; déploiement/client, régions, copies synchronisées et lieux du fournisseur ne sont pas établis. | **INCONNU / BLOCKED** | Propriétaire de service/contrats compétent, à désigner | Aucun transfert réel ni essai sur fournisseur/cible externe; ne pas inférer une région depuis `localhost`. |
| D-07 | Quelle durée, événement de départ, rotation et suppression s’appliquent à chaque catégorie, aux journaux, copies et backups? | Sessions/credentials de démonstration en mémoire; journal local append existe sans politique de rotation/rétention trouvée. | **INCONNU / BLOCKED** | Responsable métier/données et autorité opérationnelle, à désigner | Ne pas proposer de durée. Avant usage réel, décider et documenter durée, purge, backups et exception; journal labo reste hors politique produit. |
| D-08 | Quels rôles ont accès aux données, journaux, dossiers de support et exports; comment contrôler les accès et leur revue? | Les codes ont des rôles techniques/fictifs; aucun contrôle organisationnel d’accès ou approbation réelle n’est prouvé. | **INCONNU** | Responsable d’accès/owner de chaque ressource, à désigner | Aucun accès humain/administratif réel n’est considéré qualifié; conserver les privilèges de démonstration dans leur environnement. |
| D-09 | Quelle autorité qualifie les obligations applicables et confirme si un traitement peut commencer? | Backlog US-023 et baseline exigent une décision compétente; aucun avis ou base de décision n’est donné par le code. | **BLOCKED** | Autorité compétente à nommer; si nécessaire son conseil habilité | Aucun avis juridique de cette revue. Ne pas démarrer de traitement réel; escalader par canal mandaté dès que le responsable/canal aura été fourni. |
| D-10 | Quelles finalités/scopes OIDC et claims (y compris rôles) sont justifiés par cible? | Configuration synthétique du banc et code BFF disponibles; profil client réel absent. | **INCONNU** | Owner d’application, owner IdP et décideur sécurité, à désigner | Ne pas transposer le scope ou mapper claims du labo. Documenter allowlist/minimisation après qualification de la cible. |
| D-11 | Qui peut lire le journal et quel contrôle d’intégrité, d’expurgation, de rotation et d’incident lui est appliqué? | `/lab/journal` et écriture locale best-effort sont observés; le fichier est ignoré par Git, pas protégé par une politique documentée. | **Écart à arbitrer / BLOCKED pour produit** | Responsable sécurité/exploitation et owner des journaux, à désigner | Ne pas présenter le journal labo comme audit de produit ni l’exporter; confirmer les champs et règles avant réemploi. |
| D-12 | Quelle part du parcours WebAuthn est traitée par l’authentificateur/appareil/fournisseur et quelles données y sont conservées/synchronisées? | Le serveur du labo conserve credential public et métadonnées en mémoire; le dépôt ne décrit pas le traitement interne du fournisseur/appareil. | **INCONNU** | Owner de service et responsable du fournisseur/architecture, à désigner | Ne pas déclarer les données biométriques traitées ou absentes chez un tiers à partir de ce checkout; éviter tout essai réel non mandaté. |

## 3. Règle d’escalade opérationnelle

1. **Avant toute donnée réelle :** obtenir l’identification documentée de la cible, de son owner/approbateur, du responsable des flux, du rôle compétent et de la destination; documenter finalité, catégories, lieux et durées uniquement avec des sources attribuées.
2. **Si l’un manque :** ne pas démarrer le traitement; inscrire `BLOCKED` pour l’action dépendante et `INCONNU` pour les faits non observés; identifier le type d’autorité attendue sans inventer une personne ou un canal.
3. **Une fois l’autorité/le canal dûment désigné :** lui transmettre les questions D-01 à D-12 pertinentes et conserver sa décision, sa date, sa portée et sa source dans le registre autorisé. Aucun contact externe n’a été effectué dans cette revue.
4. **Pour R07 :** consommer uniquement les décisions sourcées et approuvées; pour tout champ sans finalité/nécessité confirmée, le maintenir exclu du jeu réel ou en attente. Ne pas transformer ce registre de préparation en formulaire d’export/demande de données.

## 4. Vérifications exécutées et limites

- Sources obligatoires revalidées selon `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5 et le prompt R01-C; AC relus contre le backlog, crosswalk et trace Phase 5.
- Inspection statique des fixtures synthétiques, du BFF, du module de setup Keycloak, des routes MFA/labo, des modules session/OIDC/WebAuthn/récupération et du banc local. Aucun service n’a été démarré; aucune commande d’accès externe, aucun traitement réel et aucun test produit n’ont été effectués.
- Les propositions de finalité/nécessité/rétention/roles sont laissées en attente; cette liste peut être incomplète puisque le schéma cible est inconnu.
- `python scripts/phase5/check_phase5_plan.py` — **PASS statique Phase 5** : « 14 sprints, 43 sous-phases, 66/66 AC primaires; liens et sources vérifiés. » Le script précise qu’il vérifie la structure documentaire uniquement, ne lance aucun test produit et ne constitue pas une acceptation.
- `git diff --check` — sortie vide, code de sortie 0, rejoué après les dernières retouches documentaires.
- Contrôle local des liens Markdown relatifs dans README, matrice et registre — 3 fichiers inspectés, tous les liens relatifs résolus; contrôle de complétude de la matrice: 9 lignes de flux et chacune marque l’owner/approbateur non identifié.
- Aucun test runtime/produit, accès externe, démarrage de service, traitement réel ou décision d’acceptation n’a été effectué. Le PASS statique du plan n’est pas un verdict `PASS` pour AC-US023-01/02.

## 5. Liens

- [Matrice documentaire des flux et finalités](MATRICE-FLUX-FINALITES-R01-C-2026-11-03.md)
- [Prompt R01-C](PROMPT.md)
- [Guide US-023](../../../../Product-Management/Verification-Guides/US-023.md)
- [Master IMP-01](../../IMPLEMENTATION-MASTER.md)
- [Master R01](../SPRINT-MASTER.md)

## Addendum — propriétaire projet désigné, portée des inconnues préservée

Le porteur a précisé le 2026-11-03 qu’il est l’unique owner et décideur produit/technique d’EM AUTH; aucune autre personne n’intervient dans la conduite du projet. Le directeur n’est sollicité que pour les décisions budgétaires/monétaires et la revue-cadrage finale. En conséquence, les formulations D-02/D-03 de ce registre qui peuvent être lues comme « owner EM AUTH non identifié » sont remplacées pour le **scénario synthétique** : le porteur décide finalité fonctionnelle, catégories/champs de démonstration et route interne.

Ne sont pas résolues pour un client réel : owner de l’application cliente, responsabilité de traitement externe, rôle contractuel, destinataires/fournisseurs, lieux/régions, durée de conservation et obligations applicables. Ces réserves ne signifient pas que le directeur prend ces décisions; elles signifient que le périmètre réel/les autorités concernées ne sont pas encore qualifiés. L’allowlist R07-A synthétique `subject` + `email`, rôles/secrets exclus, est décidée séparément par le porteur. Aucune décision juridique ou autorisation externe n’est inférée. Voir [`../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).
