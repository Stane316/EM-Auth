# P03 — Registre et flux hypothétiques de traitements
**Version :** 0.1 | **Statut :** RESEARCH | **Date :** 2026-10-28  
Modèle de travail, non registre légal complété, non déclaration APDP et non autorisation. [Analyse](LEGAL_ASSESSMENT.md) · [Sources](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p03). Aucune donnée réelle enregistrée ici.

## 1. Fiche commune non renseignée
Responsable(s), coordonnées et éventuel représentant/DPO : **inconnus**. Sous-traitants et contacts : inconnus. Environnement, pays de collecte, hébergement, réplications, accès support et sous-traitance ultérieure : inconnus. Personnes : utilisateurs et administrateurs hypothétiques, opérateurs du support le cas échéant. Bases et formalités : **à qualifier par traitement** ; consentement non présumé. Durées, justification, échéancier de purge et exceptions légales : **à définir**, y compris sauvegardes et journaux. Droits, point de contact, preuve d'information et procédures : à établir. Description des mesures et de leur vérification, AIPD et statut APDP : à établir. Transferts et garanties : non déterminés. Un véritable registre doit comporter les mentions applicables, notamment celles de l'article 435 et être maintenu par les acteurs compétents.

## 2. Activités envisagées
| ID | Finalité / opérations | Catégories de données et personnes | Acteurs et destinataires possibles | Base, durée, formalité | Mesures / point d'attention |
|---|---|---|---|---|---|
| T01 | Provisionner, modifier et désactiver les comptes | Identifiant, nom professionnel, email, statut et appartenance ; collaborateurs | Client, EM sur instructions, annuaire et application éventuels | Toutes à qualifier ; interconnexion art. 407 à examiner selon flux | Minimiser attributs ; revues d'habilitations ; synchronisation et désactivation testées. |
| T02 | Authentification et MFA | Identifiant, état MFA, éléments techniques de vérification ; utilisateurs | Service d'identité, client, EM si autorisé, fournisseur MFA éventuel | À qualifier ; biométrie seulement si réellement traitée, ne pas la présumer | Éviter collecte centrale de biométrie ; protéger secrets et récupération ; authentification et suspension testées. |
| T03 | Sécurité et audit | Horodatage, IP, identifiant, résultat et événements d'accès ; utilisateurs/admins | Client, opérateur, outil de logs éventuel | À qualifier ; durée et accès strictement définis | Pas de secrets, jetons, codes ou données métier ; limitation des accès et purge. |
| T04 | Assistance et récupération | Identité de contact, ticket, preuve de demande, actions de support ; demandeurs et agents | Client, EM et outil de tickets éventuel | À qualifier ; définir durée, vérification d'identité et droits | Éviter justificatifs sensibles inutiles, usurpation et accès permanent. |
| T05 | Reprise, sauvegarde et restauration | Copies des données T01–T04 selon configuration | Exploitant, stockage, opérateur de restauration | À qualifier ; durée/lieu distincts et contraintes de purge | Chiffrement, clés séparées, accès limité, essais de restauration ; aucun test effectué. |
| T06 | Notifications | Coordonnées, contenu minimal et métadonnées d'envoi | Client, service d'e-mail ou SMS éventuel | À qualifier, y compris pays, sous-traitants et transfert | Pas de secret ni information sensible dans message ou ticket ; prévention des détournements. |
| T07 | Relation commerciale propre d'EM | Contacts professionnels, demandes, éléments contractuels et facturation | EM et ses prestataires éventuels | À qualifier séparément ; durées propres et droits | Finalités distinctes du service client ; ne pas réutiliser journaux à des fins commerciales. |

Chaque ligne constitue une hypothèse à scinder si finalités, responsables ou formalités diffèrent ; le registre n'autorise aucun traitement.

## 3. Carte des flux hypothétiques et décisions à instruire
| Flux | Source → destination | Contenu | Pays / accès / formalité | Preuves à obtenir |
|---|---|---|---|---|
| F01 | Annuaire ou administration client → service d'identité | attributs minimaux T01 | Inconnus ; qualifier éventuelle interconnexion | Schéma effectif, liste de champs, responsable et analyse APDP. |
| F02 | Utilisateur → service d'identité → application | requête d'authentification et assertion/jeton | Pays, destinataires et journaux inconnus | Flux détaillés, sécurité, conservation et attribution des rôles. |
| F03 | Service → fournisseur de notification | coordonnées et message minimal | Pays de traitement et chaînes inconnus | Contrat, accès et analyse de transfert si applicable. |
| F04 | Service → supervision et stockage de logs | événements T03 | Emplacements et personnel inconnus | Liste des champs, contrôle d'accès, durées et preuve d'exclusion de secrets. |
| F05 | Système → sauvegarde → restauration | copies T05 | Stockage, réplication, opérateurs inconnus | Carte et conditions de conservation, clés et test de restauration. |
| F06 | Support distant → environnement ou tickets | données visibles ou exportées selon habilitation | Pays du personnel et possibilités d'accès inconnus | Qualifier si transfert, autorisations, accès temporaires et traçabilité. |
| F07 | Client/EM → application ou prestataire ultérieur | attributs ou données de ticket selon usage | Inconnus | Liste des destinataires, instructions, pays et formalités. |

L'accès depuis un autre pays, même sans export visible, peut constituer un transfert selon les faits et le droit applicable : qualification juridique obligatoire. Ne pas se limiter à l'adresse de l'hébergeur ; examiner sous-traitants, support, télémétrie, sauvegardes et réplications. Aucune destination ou autorisation supposée.

## 4. Fiche à compléter avant mise en œuvre
Pour chaque traitement réel : identifiant ; responsable et coordonnées ; finalité précise et base ; catégories de personnes/données ; origines et destinataires ; sous-traitants et contrats ; pays de stockage et d'accès ; transferts et autorisations ; durée justifiée et purge ; notice et droits ; mesures de sécurité ; AIPD si requise ; formalités APDP, référence de dépôt et preuve de décision le cas échéant ; propriétaire, date de revue et modification. Vérifier si un modèle APDP actuel doit être utilisé.
