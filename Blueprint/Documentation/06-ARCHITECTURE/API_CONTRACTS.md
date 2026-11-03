# P15 — Contrats d’interface et permissions candidats
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Architecture](SYSTEM_ARCHITECTURE.md) · [Données](DATA_MODEL.md) · [Essais](ARCHITECTURE_VALIDATION.md) · [P09](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md).

## 1. Statut et frontières
Contrats **logiques illustratifs**, non endpoints déployés, ni promesse de produit ; noms et chemins restent à concevoir avec le RP, fournisseur et propriétaire. Les échanges standards OIDC/OAuth/SAML/SCIM relèvent de leurs spécifications et configurations réelles, pas d’une API maison qui prétend les remplacer. La communication peut être une procédure manuelle contrôlée si elle remplit toutes les exigences ; toute API est conditionnelle au cas.

**Pourquoi pas d’OpenAPI exécutable maintenant ?** Ni application, IdP, type d’authentification interservices, schéma complet, versionnement ni URLs ne sont connus. Une spécification génératrice maintenant figerait de fausses interfaces. Ce document sert de contrat sémantique ; produire un OpenAPI versionné, validé et testable après choix du périmètre, avec exemples fictifs, profils de sécurité et erreurs, avant implémentation. OpenAPI décrit une interface ; il n’applique ni autorisation ni sécurité [P15-S08].

## 2. Principes de transport et d’autorisation
HTTPS/TLS et validation du serveur ; clients interservices authentifiés selon capacité et risque (par exemple mTLS ou OAuth client credentials qualifiés), politiques et secrets gérés ; jamais considérer une simple clé d’API ou un ID client comme autorisation suffisante. Interface utilisateur : session serveur, cookie protégé et anti-CSRF ; pas de token d’accès remis au navigateur dans profil BFF. Chaque requête vérifie principal, mandat, rôle, organisation, cible, objet et propriétés demandés ; l’organisation transmise ne vaut pas preuve d’appartenance. Permissions refusées par défaut, limitation de débit et de taille ; configuration d’URL de tiers réservée à opérateurs autorisés et contrôles SSRF. Réponses privées `Cache-Control: no-store` si approprié, pas de secrets en URL ni journaux ; le protocole OIDC peut placer un code d’autorisation dans callback et exige protections de fuite explicitées dans l’architecture.

## 3. Catalogue des opérations et permissions
| ID / opération logique | Entrée minimale ; préconditions | Réponse / effets ; acteurs autorisés | Exigence / parcours |
|---|---|---|---|
| C15-01 Début / retour d’authentification | Application configurée, transaction et liaison navigateur ; profil OIDC si retenu. | Succès : session RP après validation ; erreur : pas de session. Utilisateur, BFF, IdP ; paramètres selon protocole. | REQ-13-05/06/16/18 ; E02–E05. |
| C15-02 Fin session RP | Session active et protection anti-CSRF ; requête sur session propre. | Session RP invalidée côté serveur, portée claire ; autres sessions non promises. Utilisateur ou opérateur mandaté si procédure. | REQ-13-19/31 ; E06. |
| C15-03 Demander changement / récupération | Identité et opération strictement nécessaires, preuve selon canal et type ; pas de secret ou pièce par défaut. | Accusé générique si non authentifié ; création seulement selon politique. Utilisateur / support mandaté ; non authentifié ne consulte pas détails. | REQ-13-04/08/09 ; E07–E08. |
| C15-04 Approuver demande sensible | Référence opération, décision, version et authentification forte fraîche ; autorisation de l’objet et rôle. | Refus si approbateur = initiateur lorsque double contrôle requis, ou mandat/preuve absents. Approbateur autorisé distinct. | REQ-13-02/08/15/20 ; E09. |
| C15-05 Ordonner retrait | Référence identité et périmètre validés, inventaire versionné, raison minimale et déduplication ; rôle autorisé. | Acceptation persistée et opération consultable ; non équivalente au retrait. Gestionnaire autorisé ; exécution par adaptateur séparé. | REQ-13-11/12/13 ; E09–E10. |
| C15-06 Consulter opération / état par cible | Référence opaque ; acteur autorisé sur opération et chaque cible. | Retourne état, temps, portée et observation minimale ; ne révèle pas objet non autorisé. Demandeur ou support/approbateur mandatés. | REQ-13-12/22/25 ; E08/E10/E11. |
| C15-07 Exécuter / vérifier une cible | Ordre autorisé, référence unique, version cible et capacité qualifiée ; identité machine authentifiée et moindre privilège. | Réponse de commande distinguée de vérification d’effet ; échec/incertitude conservés. Adaptateur mandaté uniquement ; pas API publique par défaut. | REQ-13-12/13/21 ; E10. |
| C15-08 Consommer ressource | Session ou access token authentique et destiné à l’API, politique et statut ; action + objet + propriétés. | Données minimales si autorisé ; refus en cas de droits absents ou état requis indisponible. Serveur ressource décide. | REQ-13-14/36. |
| C15-09 Export autorisé / réconciliation | Mandat de sortie ou restauration, portée et destinataire vérifiés. | Export minimal protégé, inventaire et journal ; pas d’export de facteurs non portables ni de clés privées. Responsable mandaté. | REQ-13-27/32. |

## 4. Sémantique et erreurs proposées
| Situation | Sémantique HTTP candidate si interface HTTP choisie | Implication |
|---|---|---|
| Lecture autorisée | 200 + représentation minimisée | Une lecture ne doit pas provoquer d’opération sensible. |
| Opération créée en différé | 202 + référence opaque / URL relative de statut autorisée | Acceptée durablement, pas exécutée ou confirmée ; 202 sans persistance n’est pas conforme à ce contrat. |
| Validation de format | 400 ou 422 selon contrat | Détail seulement si ne divulgue pas compte ; rejeter propriétés non permises. |
| Authentification manquante | 401 + challenge si applicable | Pas de détail sensible ; cookies et fournisseurs peuvent avoir comportement dédié. |
| Rôle ou objet interdit | 403 ou 404 selon politique de confidentialité cohérente | Autorisation par objet/propriété ; réponse uniforme pour éviter énumération. |
| Conflit version ou clé | 409 ; précondition HTTP `If-Match` échouée 412 si retenue | Aucun effet ; corriger après relecture autorisée. |
| Débit ou disponibilité | 429 ou 503, `Retry-After` si applicable | Aucun replay automatique d’opération sensible ; résultat peut être inconnu si réponse a été perdue. |
| Échec interne | 500, référence opaque | Pas de stack trace, données personnelles ou secrets ; vérifier état avant nouvelle demande. |

Format `application/problem+json` RFC 9457 si retenu pour API maison : `type`, `title`, `status`, `detail` sûr et `instance` opaque facultatif ; aucune donnée de compte, secret ou pile. Les réponses protocolaires OAuth et SCIM gardent leur format propre. Un état d’opération est une représentation métier, pas nécessairement un problème HTTP. Ne pas faire croire qu’un 200 ou 202 prouve effet distant.

## 5. Dédoublonnage et pannes
Pour une mutation sensible exposée sous HTTP, proposer une **clé client opaque à forte entropie**, sur canal authentifié, portée à l’organisation, principal/client, opération et cible ; la clé n’est pas un secret d’accès ni un droit à lire l’opération. Le serveur valide autorisation à **chaque** réception et à chaque lecture ; il stocke atomiquement clé + empreinte de requête canonique + opération + état dans transaction durable. Même clé et même charge dans la même portée renvoient la référence et l’état existants ; même clé avec contenu différent → conflit sans nouvel effet. Requêtes concurrentes doivent être sérialisées par contrainte atomique ; ne pas accepter la clé d’un autre principal pour divulguer une opération.

Définir par contrat durée de conservation, limites de stockage, purge, fenêtre de répétition, fuseaux et reprise après restauration ; aucune durée inventée. Après expiration/purge, la même clé ne permet plus de savoir si un effet antérieur existe : **ne pas réexécuter sur cette seule base** ; consultation du registre/tombstone durable selon politique ou escalade humaine, et traiter INCONNU en l’absence de preuve. Empreintes et clés restent protégées. La déduplication locale ne garantit pas l’unicité d’un effet distant : utiliser capacités idempotentes ou clé de cible quand disponibles, contrôle de l’état distant et réconciliation ; sinon arrêt et escalade. Vérifier concurrence, crash entre persistance et émission, crash après effet distant avant accusé, perte/récupération de la table de déduplication. RFC 9110 déconseille la relance automatique de méthode non idempotente sans garantie ; l’interface utilisateur P14 ne lance pas de reprise automatique [P15-S06].

## 6. Versionnement et sortie
Inventorier versions et propriétaires, politique d’évolution additive et tests de compatibilité, échéance et migration convenues avant dépréciation. Pas de version en production présumée. Restreindre champs, formats et taille ; ne pas exposer masse de données dans pagination ou filtre sans autorisation. Aucun webhook, événement de sécurité distribué, SCIM, fournisseur de messagerie ou code client n’est implicitement exigé par ces contrats. Si introduit : qualifier origine, authentification, rediffusion, ordre, rejeu, temps, données minimales, délais et preuve de livraison, puis tester.
