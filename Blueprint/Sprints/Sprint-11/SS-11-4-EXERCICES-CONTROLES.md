# Sous-sprint 11.4 — Exercices contrôlés de reprise et d'incident

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Sous mandat et après tests-first, exercer la restauration, les scénarios de compromission, les alertes et le renouvellement TLS dans un environnement fictif isolé. Ce document n'exécute aucun exercice.

## Préconditions cumulatives
- Mandat couvrant précisément S11, cibles, opérateurs, code/tests, sauvegarde, panne, rotation fictive, TLS de test, réseau, communication, conservation et arrêt. Toute opération sur un service réel ou un domaine public exige un mandat distinct et ses conditions applicables.
- Moyens et versions réellement disponibles ; IdP/base/application de test, copie fictive chiffrée, clé de test, cible de restauration distincte et trace indépendante identifiés ; communications externes neutralisées sauf autorisation spécifique.
- Runbooks et tests [11.3](SS-11-3-TEST-FIRST-RUNBOOKS.md) préparés ; premier échec attendu du comportement nominal manquant observé dans un environnement valide. Aucun mot de passe, facteur ou donnée client réels.

## Activités futures
1. Vérifier mandat, versions, source, cible, réseau et canaux ; arrêter si un système ou destinataire réel hors périmètre apparaît. Conserver les ressources et preuves selon autorisation sans suppression implicite.
2. Exercer la défaillance de collecte ou d'alerte, puis un relais fictif autorisé : vérifier observation, escalade et journal expurgé. Qualifier séparément simulation de rôles et disponibilité de personnes réellement habilitées.
3. Simuler compromission de compte/facteur ou secret fictifs ; vérifier suspension, récupération sensible avec preuve indépendante et double contrôle, révocation côté émetteur et rotation des consommateurs concernés. Aucun secret ou donnée biométrique dans les preuves.
4. Restaurer une copie fictive chiffrée sur une cible isolée ; vérifier clé, intégrité, versions et données récupérées. Réconcilier les retraits postérieurs depuis une trace de test indépendante et observer les refus sur chaque cible incluse avant toute réouverture ; trace absente ou cible non observable = accès concernés fermés, INCONNU et escalade.
5. Mesurer `t0`, dernier point réellement récupérable `tp`, début de restauration `tr`, vérification métier sûre `tv`, écritures perdues et incertitudes. Comparer aux seuils convenus seulement s'ils existent ; sans objectif métier, conformité INCONNUE.
6. Exercer le renouvellement TLS **de test** avec méthode et domaine explicitement autorisés ; vérifier la chaîne de confiance applicable au contexte, la nouvelle validité, l'alerte d'expiration et le comportement d'échec. Un certificat staging ou local n'atteste pas le renouvellement d'un domaine public réel.
7. Rejouer les mêmes assertions et cas négatifs ; aucun affaiblissement pour PASS. Documenter toute correction légitime et retest. Expurger preuves, arrêter/conserver les ressources selon mandat, sans suppression hors périmètre.

## Critères de sortie
Preuves datées par scénario, cible, rôle, version et catégorie réel/double ; mesures et limites connues ; aucun objectif, opérateur ou SLA réel déduit d'une simulation. Un échec critique, historique manquant ou absence d'autorisation bloque G4 pour le périmètre concerné.

## Sorties si exécuté
Rapport d'exercices, chronologie et mesures expurgées, états des alertes/certificats, écarts et ressources conservées ; transmettre à [11.5](SS-11-5-DECISION-TRANSITION.md).

## Risques
Restauration qui réactive des droits, secret révélé, notification réelle accidentelle, modification d'un certificat public non autorisée, fausse mesure ou perte de données. Arrêter, garder fermés les accès concernés et escalader selon mandat.
