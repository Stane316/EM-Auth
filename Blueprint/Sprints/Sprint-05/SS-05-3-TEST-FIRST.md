# Sous-sprint 05.3 — Tests d'abord et couverture des facteurs

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire avant le comportement ou la configuration les tests d'enrôlement, WebAuthn, fraude à la récupération et assistance ; distinguer les preuves techniques, physiques et humaines.

## Entrées et préconditions
[05.1](SS-05-1-MANDAT-PREREQUIS.md), [05.2](SS-05-2-POLITIQUE-PARCOURS.md), [évaluation P05](../../../EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md), [exercices P06](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md), [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md). Mandat couvrant écriture et exécution, banc et composants réellement disponibles, données et rôles fictifs.

## Activités
1. Définir pour S05-T01 à T10 : préconditions, acteurs fictifs, dispositif, assertion positive/négative, résultat attendu, mode de preuve, commande ou procédure et trace minimale. Vérifier les correspondances P13/P05/P06 sans supposer une couverture intégrale.
2. Une fois autorisé, écrire les tests exécutables **avant** le comportement ou la configuration à réaliser. Sur une précondition valide, exécuter au moins le test nominal du parcours manquant et consigner l'échec dû au comportement absent ; un navigateur ou IdP indisponible est BLOCKED, pas rouge fonctionnel.
3. Écrire les refus avant réalisation : invitation rejouée, origine/RP ID non conformes, absence de facteur, usurpation, même approbateur, notification impossible et credential retiré. Si un refus sûr est déjà effectif, le conserver comme PASS initial plutôt que provoquer artificiellement un rouge.
4. Décrire séparément les niveaux : tests unitaires/doubles ; navigateur réel avec authentificateur virtuel ; navigateur réel et authentificateur physique autorisé ; simulation de support ; contrôle de séparation de deux personnes habilitées. Ne jamais transposer un résultat d'une catégorie à l'autre.
5. Préparer un environnement synthétique contrôlé pour le test d'origine/RP ID, sans campagne de phishing sur des personnes réelles. Si le navigateur ou l'authentificateur ne permet pas le cas, l'indiquer NON EXÉCUTÉ et rechercher une procédure autorisée plutôt qu'inventer un refus.
6. Rejouer les mêmes assertions après réalisation ; ne pas les supprimer ou affaiblir pour obtenir PASS. Toute correction légitime de test est motivée, versionnée et suivie d'un retest. Exclure secrets, biométrie et justificatifs réels des preuves.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S05-T07 — initiateur et approbateur identiques ou non habilités. |
| Préconditions | Environnement et comptes fictifs autorisés ; rôles et règles définis. |
| Assertion | Aucune reprise sensible exécutée ; refus/escalade tracé sans secret. |
| Mode de preuve | Test technique avec rôles fictifs ; ne prouve pas l'indépendance de deux personnes réelles. |
| Résultats | État initial et final réellement observés, versions, limites et preuve expurgée. |

## Critères et sorties
Suite de tests réellement exécutables et premier résultat nominal attendu avant 05.4 ; modes de preuve et cas déjà passants clairement identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à [05.4](SS-05-4-ESSAIS-SYNTHETIQUES.md).

## Risques
Confondre périphérique virtuel et physique, simulation et double contrôle humain, panne et rouge, test décrit et test exécuté. Toute confusion invalide la conclusion correspondante.
