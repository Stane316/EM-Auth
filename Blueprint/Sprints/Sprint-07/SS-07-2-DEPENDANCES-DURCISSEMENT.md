# Sous-sprint 07.2 — Dépendances, avis et durcissement

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Préparer, puis sous mandat établir, l'inventaire des composants et contrôles de durcissement réellement applicables au laboratoire ; identifier les vulnérabilités connues et leurs décisions de traitement.

## Entrées
[07.1](SS-07-1-MANDAT-ETAT.md), [stack recommandée](../../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md), [sources](../../../EM-AUTH/10-ROADMAP/SOURCES.md), [CI P16](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md).

## Activités
1. Inventorier ce qui existe effectivement : code, images, runtime, dépendances directes/transitives, fichiers de verrouillage, licences, source, versions supportées et empreintes. Aucun composant n'est supposé installé faute de preuve.
2. Reconsulter les avis officiels au moment du travail. Pour l'avis Express/body-parser mentionné dans la recherche du 28 octobre 2026, vérifier si le composant est réellement présent et sa **version résolue**, y compris transitive. Si vulnérable, appliquer un correctif approprié après autorisation et retester ; s'il est absent, justifier N/A. Une mesure temporaire ne remplace pas le suivi d'un correctif.
3. Vérifier compatibilité et impact des mises à jour, licences, support et avis Keycloak, PostgreSQL, Node et outils réellement utilisés. Préparer un plan de traitement, responsable, preuve et retest ; ne pas conclure absence de CVE sans vérification.
4. Définir les contrôles de durcissement : configurations par environnement, accès minimaux, exposition réseau, limites de requêtes/ressources, dépendances figées, données fictives et aucune valeur secrète dans dépôt, images, logs ou preuves.
5. Préparer SBOM et provenance si les outils et autorisations existent ; relier source, build et digest. Documenter leurs limites : digest ≠ sécurité ou origine autorisée, SBOM ≠ inventaire nécessairement complet ni absence de vulnérabilité.
6. Pour chaque risque ou exception, noter criticité, cible, mesure, délai et décision d'un responsable habilité ; un contrôle indispensable ne peut être supprimé par simple commodité.

## Critères et sorties
Avant changement : inventaire et vérifications définis. Après revue : chaque composant a source, version réelle, statut de support et avis vérifiable ou INCONNU ; body-parser est corrigé, bloqué ou N/A justifié selon la situation réelle. Livrables futurs : matrice composants/avis, plan de durcissement, exceptions et preuve de retest ; transmettre à [07.3](SS-07-3-TEST-FIRST-CI.md).

## Risques
Traiter une ancienne page comme tarif ou version actuelle, ignorer une dépendance transitive, interpréter un digest comme assurance ou déclarer un patch appliqué sans composant observé. Conserver l'incertitude et bloquer l'action concernée.
