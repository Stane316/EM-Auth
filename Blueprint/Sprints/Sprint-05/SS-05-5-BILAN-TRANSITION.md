# Sous-sprint 05.5 — Bilan et relais vers S06

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h, hors attentes de décision.

## Objectif
Présenter les preuves et lacunes d'enrôlement, de MFA, de récupération et d'utilisabilité, puis préparer S06 sans lancer le retrait multi-cibles ou le pilote.

## Entrées
Résultats effectivement disponibles de [05.1](SS-05-1-MANDAT-PREREQUIS.md), [05.2](SS-05-2-POLITIQUE-PARCOURS.md), [05.3](SS-05-3-TEST-FIRST.md) et [05.4](SS-05-4-ESSAIS-SYNTHETIQUES.md) ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). Une fiche de plan ne prouve pas qu'une étape a été réalisée.

## Activités
1. Relever seulement mandats, versions, navigateurs, authentificateurs et opérateurs réellement documentés ; indiquer les scénarios indisponibles et les motifs.
2. Consolider les scénarios S05-T01–T10 : préconditions, assertions, observation initiale/finale, preuve, catégorie de dispositif et limites. Distinguer IdP réel/double, authentificateur virtuel/physique et simulation de rôles/deux opérateurs effectifs.
3. Examiner les écarts critiques : défaut de vérification d'origine/RP ID, UV non conforme à la politique, fraude au support, double contrôle non établi, facteur incompatible, notification ou assistance défaillante.
4. Décrire précisément ce qui est démontré et ce qui ne l'est pas : aucun AAL ou conformité automatique, aucune compatibilité universelle, aucune preuve humaine par simulation, aucune révocation globale des sessions par retrait du facteur.
5. Préparer S06 : ordre de désactivation autorisé, retrait des droits, contrôle des sessions/jetons, mesure du dernier refus par cible et cas de cible indisponible. Les seuils et conditions restent à définir ; ne pas créer le dossier S06 ni exécuter ses travaux sans demande et autorisation.
6. Présenter la décision sur les écarts et la suite ; consigner auteur habilité, date, version, périmètre et réserves si l'accord est réel, sinon EN ATTENTE.

## Critères et sorties
Rapport reproductible, preuves expurgées et résultats qualifiés PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ selon observation. Compatibilité physique ou double contrôle humain indisponibles restent des limites explicites ; résultat critique manquant bloque la conclusion correspondante. Livrables futurs : bilan S05, tableau de tests, risques, ressources conservées et transmission S06.

## Risque majeur
Confondre le retrait d'un facteur avec le retrait de toutes les sessions et jetons ; maintenir les deux vérifications distinctes et ne promettre aucun délai non mesuré.
