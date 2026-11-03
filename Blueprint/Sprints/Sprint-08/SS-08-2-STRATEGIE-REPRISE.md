# Sous-sprint 08.2 — Stratégie de sauvegarde, clés et reprise

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Concevoir la politique candidate et le protocole de restauration synthétique, y compris chiffrement, récupération des clés, réconciliation et mesure de délais, sans inventer d'objectifs ou de moyens réels.

## Entrées
[08.1](SS-08-1-MANDAT-PREREQUIS.md), [runbooks P17](../../../EM-AUTH/08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md), [exercices P10](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md), [exercices P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md).

## Activités
1. Recenser données, configuration, versions, accès, certificats, secrets, journaux et composants nécessaires à une reprise cohérente ; distinguer matériel fictif, dépendance externe, éléments à recréer et inconnues.
2. Décrire copies chiffrées isolées, accès minimaux et distincts aux sauvegardes et clés, lieu de conservation, protection contre suppression, intégrité, rotation et méthode de récupération d'une clé ; ne fixer ni fréquence ni rétention réelles sans décision.
3. Définir cible de restauration séparée, isolation réseau et blocage des notifications sortantes. Identifier versions, ordre de reprise et vérifications ; empêcher tout écrasement de la source ou connexion à un système hors mandat.
4. Définir scénario de retrait après sauvegarde et source indépendante fiable à utiliser pour réconcilier suspensions, rôles, facteurs et sessions avant réouverture. Si source absente ou compromise : accès concernés fermés, état INCONNU, requalification manuelle.
5. Définir protocole `t0`, `tp`, `tr`, `tv` : événement fictif, dernier point réellement récupérable, début de restauration et vérification métier sûre après réconciliation. Inclure écritures de référence, WAL si applicable, incertitudes et cohérence inter-composants ; l'heure de fin d'une copie ne prouve pas son point récupérable.
6. Préparer objectifs RTO/RPO et critères de service **à décider** ; un seuil local fictif ne crée pas un engagement client. Définir autorité de réouverture, support et escalade comme rôles à attribuer.

## Contrôles et sorties
Avant revue : critères de couverture des composants, clés, isolement, réconciliation, mesures et rôles. Après revue : chaque champ est sourcé ou explicitement INCONNU ; aucun objectif ou responsable réel inventé. Livrables futurs : politique candidate, inventaire, protocole et questions ; transmettre à [08.3](SS-08-3-TEST-FIRST.md).

## Risques
Sauvegarde illisible, clé inaccessible, journal post-snapshot absent, point récupérable mal identifié, restauration connectée au réel. Bloquer toute réouverture si preuve ou autorisation manque.
