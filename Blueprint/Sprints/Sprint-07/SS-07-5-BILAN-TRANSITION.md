# Sous-sprint 07.5 — Bilan et relais vers S08

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h, hors attentes de décision.

## Objectif
Consolider les contrôles réellement exécutés, les écarts de chaîne logicielle, les conditions de revue et le coût des moyens envisagés ; préparer S08 sans lancer automatiquement sauvegarde ou exploitation.

## Entrées
Résultats effectivement disponibles de [07.1](SS-07-1-MANDAT-ETAT.md), [07.2](SS-07-2-DEPENDANCES-DURCISSEMENT.md), [07.3](SS-07-3-TEST-FIRST-CI.md) et [07.4](SS-07-4-CONTROLES-FORGE.md) ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). Un dossier de plan ne prouve pas l'exécution d'une étape.

## Activités
1. Rassembler les mandats, versions et moyens réellement établis, puis les scénarios S07-T01 à T10 avec préconditions, preuves, outils et limites ; identifier toute étape non exécutée.
2. Présenter l'état de l'avis body-parser selon composant présent/absent et version réellement vérifiée ; ne pas dire qu'un patch est appliqué sans preuve de résolution et de retest.
3. Distinguer contrôles locaux, CI effective, règles de branche privée, capacité de contournement et revue indépendante. Si une capacité manque, indiquer BLOCKED/NON EXÉCUTÉ ; le local ne ferme pas la porte de branche.
4. Consolider vulnérabilités, écarts, exceptions, propriétaires et décisions réellement reçues. Une exception sans autorité, portée ou durée ne vaut pas acceptation ; une faille critique non traitée bloque la promotion concernée.
5. Préparer S08 : choix d'environnement autorisé, inventaire des secrets, sauvegardes chiffrées, supervision et restauration/réconciliation à exercer. Ces sujets sont futurs et ne sont pas réputés exécutés.
6. Présenter la décision de clôture et de suite ; consigner auteur habilité, date, version et réserves uniquement si preuve explicite. Ne pas créer le dossier détaillé S08 ni exécuter ses travaux sans demande et autorisations.

## Critères et sorties
Bilan reproductible, preuves expurgées et statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Cas critiques, revue ou branche non démontrés bloquent la conclusion correspondante. Livrables futurs : rapport S07, inventaire/avis, état CI et revue, écarts et relais S08.

## Risque majeur
Présenter des scans locaux, un digest ou un SBOM comme preuve globale de sécurité, de branche protégée ou de conformité. Indiquer la portée précise et les contrôles non réalisés.
