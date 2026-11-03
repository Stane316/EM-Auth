# P15 — Modèle de données logique et gouvernance
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Architecture](SYSTEM_ARCHITECTURE.md) · [API](API_CONTRACTS.md) · [Traitements P03](../01-DISCOVERY/PROCESSING_REGISTER.md) · [P06](../02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md). Modèle conceptuel : pas de schéma physique, d’implémentation, de migration, de rétention ou de base de données sélectionnés.

## 1. Relations et invariants
```text
Organisation 1---n Application/Cible
Organisation 1---n Identité ---n Liaison identité externe (issuer, subject)
Identité 1---n Attribution de rôle (portée, cible, période)
Identité 1---n Session RP [référence, état, limites]
Identité 1---n Demande/Opération 1---n RésultatCible
Opération 1---n Approbation (acteur distinct si règle sensible)
Opération 1---n ÉvénementAudit (données minimales)
```
Un identifiant interne est opaque et non dérivé d’e-mail ; l’e-mail peut changer et ne suffit pas à fusionner. Pour OIDC, l’unicité externe est le couple `(issuer, subject)` dans le contexte de confiance pertinent ; subject pairwise ou changement d’IdP peut nécessiter mapping autorisé, pas fusion automatique. Une source client n’est autoritative qu’après qualification. L’organisation logique est le périmètre de référence ; si multi-organisation, l’unicité, l’autorisation et l’isolation doivent être précisées et testées au-delà du seul identifiant.

## 2. Dictionnaire minimal
| Entité / champs logiques | Source / écriture | Usage et contraintes | Protection / cycle |
|---|---|---|---|
| Organisation : id, statut, version politique | Administration mandatée | Référentiel du périmètre ; id non accepté seul comme preuve d’accès. | Accès restreint ; durée à fixer. |
| Identité : id opaque, source_id, identifiant source stable, statut, version | Source client qualifiée ; rapprochement autorisé | Statuts proposés : en attente, active, suspendue, retirée ; collision ou source inconnue = vérification manuelle. | Données personnelles ; minimisation, conservation et suppression selon P03. |
| Liaison externe : identity_id, issuer, subject, état | Issuer configuré et transaction vérifiée | Unicité couple issuer/subject selon confiance, vérification indépendante pour rapprochement et migration. | Pseudonyme réidentifiable, non secret mais confidentiel. |
| Application / cible : id, propriétaire, type, portée, méthode de contrôle, version inventaire | Responsable applicatif mandaté | Définit tous RP/API/IdP dans périmètre ; source d’état et capacité de vérification à renseigner. | Référentiel sensible ; validation de configuration contre SSRF. |
| Attribution : identité, rôle, cible, portée, début/fin, état/version | Autorité métier après approbation | Autorisation au niveau ressource ; ne pas donner rôle à partir d’un champ reçu sans validation. | Historique minimal selon politique, accès limité. |
| Session RP : référence opaque, identité, RP, état, dernière activité, auth_time et limites | RP/BFF | Stockage serveur ; accès refusé si expiré/révoqué ; auth_time ne prouve pas seul le niveau MFA. | Cookie secret non journalisé ; limites et rétention à convenir. |
| Moyen d’authentification : référence et état strictement nécessaires | IdP / propriétaire du moyen | Métadonnées limitées ; l’IdP reste source technique. | Pas de mot de passe, code, clé privée ou biométrie dans base métier. |
| Opération : id, acteur, type, cible, version inventaire, statut, temps, référence de requête | Service de coordination | États et transitions [API](API_CONTRACTS.md) ; aucune preuve de succès distant par simple acceptation. | Visibilité restreinte, durées et purge à définir ; journal expurgé. |
| Approbation : opération, approbateur, décision, moment, référence preuve | Service autorisé | Attribuer rôle et indépendance ; deux actions d’un même acteur ne font pas double contrôle. | Ne stocker aucune pièce ou secret par défaut. |
| Résultat cible : opération, cible, étape, état, date d’observation, source et preuve minimale | Adaptateur / vérificateur mandaté | Confirmation exige preuve définie pour cible ; inaccessible = inconnu ; versions et délais à mesurer. | Données potentiellement personnelles ; lecture par mandat. |
| Événement audit : id, moment UTC, acteur/pseudonyme, action, cible, résultat, corrélation | Chaque composant envoie données minimales | Intégrité et suivi des pertes ; journal technique distinct de preuve d’effet. | Accès/suppression contrôlés, durées à définir, aucun secret. |
| Déduplication : portée, clé protégée, empreinte canonique, opération, état et expiration | Coordonnateur | Unicité transactionnelle dans périmètre qualifié ; pas d’exactly-once distant. | Ne pas exposer clé ; TTL et tombstone à convenir. |

## 3. États et règles
Identité : `en_attente → active → suspendue → retirée` ; réactivation seulement par ordre autorisé et nouvelle vérification selon politique. Ceci n’impose pas un workflow fournisseur. Une restauration depuis sauvegarde ne restaure pas automatiquement un droit : réconcilier événements après point de restauration et empêcher l’accès tant que l’historique nécessaire est incomplet.

Opération : `reçue → en_attente_approbation → autorisée → en_cours → confirmée | partielle | échouée | inconnue`. Refus/annulation avant exécution ne doivent pas produire d’effet ; en cours ne peut être annulé sans protocole d’effet/cible. `partielle` signifie au moins une cible confirmée et une autre non confirmée ou en échec ; `inconnue` quand on ne peut établir l’effet, y compris lors d’une réponse perdue. Si la portée est vide ou incomplète, pas de confirmation globale. Les états de cible incluent `non_traitée`, `en_cours`, `confirmée`, `échec`, `inconnue` ; un accusé de commande n’est pas une vérification de refus. Séparer moment d’ordre, d’effet, d’observation et de journalisation ; temps et seuils non déterminés.

## 4. Gouvernance et confidentialité
Classifier les champs avec propriétaire, finalité, accès, localisation, transferts, sous-traitants, durée, suppression et procédure des droits dans le registre P03. Un identifiant pseudonyme, trace ou horodatage peut rester une donnée personnelle. Les journaux excluent secrets et données de preuve inutiles ; aucun stockage central de biométrie impliqué. Cryptographie au repos et transit selon risque et choix qualifié ; clés, accès et sauvegardes séparés, politique de purge y compris copies et exceptions légales à déterminer. Aucun délai ou localisation inventé.

Avant import ou liaison : accord de l’autorité, définition mapping, contrôle collision, essais fictifs, validation de qualité et piste d’audit ; les flux SCIM éventuels suivent RFC 7644/7643 réellement qualifiés, pas un contrat maison assimilé à SCIM. Droit d’accès, correction ou suppression et rétention doivent être traités selon les obligations vérifiées et responsabilités convenues, sans destruction d’éléments de preuve nécessaire non examinée juridiquement.
