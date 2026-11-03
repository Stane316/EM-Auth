# Sous-sprint 02.2 — Données, flux et frontières de responsabilité

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Représenter les données et les échanges envisagés pour le scénario à une organisation et une application, en séparant les responsabilités d'EM AUTH, de l'application, du client et des prestataires. La représentation reste logique et conditionnelle tant qu'aucun cas réel n'est qualifié.

## Entrées
Contraintes de [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md) si disponibles ; [architecture recommandée](../../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md) ; [modèle de données P15](../../../EM-AUTH/06-ARCHITECTURE/DATA_MODEL.md) ; [registre de traitements P03](../../../EM-AUTH/01-DISCOVERY/PROCESSING_REGISTER.md) ; [analyse juridique exploratoire](../../../EM-AUTH/01-DISCOVERY/LEGAL_ASSESSMENT.md) ; [cahier proposé](../../Cahier-des-charges-modele.docx).

## Activités
1. Recenser les acteurs logiques et leurs responsabilités candidates : utilisateur, organisation, application/API, fournisseur d'identité, BFF, administrateur, support, opérateur et responsable de traitement. Aucune nomination ni attribution juridique sans faits.
2. Décrire les flux synthétiques : invitation et enrôlement ; connexion navigateur–IdP–BFF ; accès applicatif ; récupération ; désactivation et révocation ; journaux ; sauvegarde, restauration et export. Pour chacun : origine, destination, finalité, données minimales, canal, accès, lieu et statut de connaissance.
3. Séparer les catégories : identifiants et attributs nécessaires, métadonnées d'authentification et facteurs, sessions/jetons, événements d'audit, données de support et sauvegardes. Ne collecter aucun secret ni justificatif réel pour rédiger ce plan.
4. Identifier frontières de confiance : navigateur/poste partagé, proxy/BFF, IdP, application/API, stockage, outils de support et prestataires. Le contrôle d'identité ne remplace pas l'autorisation métier côté ressource.
5. Pour chaque traitement envisagé, noter finalité, base et rôles **à qualifier**, rétention, régions, accès aux sauvegardes, sous-traitants, transferts et autorisations manquantes. Une source légale exploratoire ne vaut pas avis juridique ; ne pas inventer une obligation, dispense ou délai.
6. Préparer les questions adressées à l'organisation et au conseil compétent pour un futur usage réel ; le recueil auprès de tiers n'est pas effectué sans mandat.

## Exemple de cartographie à produire si exécuté

| Flux envisagé | Données / protection | Responsabilité et état |
|---|---|---|
| Connexion | Code OIDC et session ; jetons côté serveur dans l'architecture proposée. | IdP/BFF candidats ; protocole et application à confirmer. |
| Contrôle d'une ressource | Identité ou attributs minimaux et demande d'accès. | Application/API décide des droits ; contrat et règles à qualifier. |
| Récupération sensible | Référence de demande, résultat du contrôle et approbations ; aucun secret dans les traces. | Vérification indépendante et double contrôle requis par la proposition ; opérateurs inconnus. |
| Sauvegarde/restauration | Données nécessaires, chiffrées et isolées selon politique future. | Exploitant, région, clés et conservation inconnus. |

## Critères et contrôle documentaire
Avant analyse : définir liste de flux et champs obligatoires. Après analyse : chaque flux possède source, destination, catégorie, finalité, frontière, responsable pressenti et état de connaissance, ou marque explicitement l'inconnue. Aucun transfert réel ou conformité n'est déclaré sans décision et preuve. Préserver les sources.

## Sorties et transfert
Livrables futurs : cartographie logique, inventaire des données, matrice des responsabilités et registre de questions juridiques. Transmettre les frontières et inconnues à [02.3](SS-02-3-RISQUES-PREUVES.md).

## Risques
Données excessives dans les journaux, attribution prématurée des rôles juridiques ou hypothèse de résidence d'un hébergeur. Mesure : minimisation, validation juridique locale et refus de traiter les données réelles avant qualification et autorisation.
