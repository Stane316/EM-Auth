# Prompts d'exécution encadrés — Sprint 05

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque étape exige un mandat adapté. Un prompt ne vaut ni G2, ni permission d'utiliser un appareil, un compte, des données personnelles, un réseau, un facteur ou un budget.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-05/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-05/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S04 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S05 et chaque action technique avant configuration, écriture ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Identités, facteurs, rôles et canaux fictifs uniquement ; pas de phishing sur personnes réelles, achat, compte externe, client réel ou exposition publique implicites. N'utilise ni appareil ni réseau sans accord ; ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, recommandations, décisions, tests avec doubles et composants réels, authentificateurs virtuels/physiques et simulation/deux opérateurs effectifs. N'invente aucun appareil, résultat, AAL, conformité ou approbation. Expurge les preuves : aucun mot de passe, OTP, PIN, QR, jeton, biométrie ou justificatif réel. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.

## Prompt 05.1 — Mandat et prérequis

> En appliquant le tronc commun, suis `SS-05-1-MANDAT-PREREQUIS.md`. Vérifie les décisions et preuves S04 effectivement disponibles, puis la portée G2 pour S05, appareils, navigateurs, rôles fictifs et données. Ne présume pas qu'un plan S04 est un résultat, ni qu'un matériel ou deux opérateurs existent. Sans mandat et préconditions, rédige les inconnues et marque l'exécution BLOCKED ; transmets à 05.2.

## Prompt 05.2 — Politique et parcours

> En appliquant le tronc commun, suis `SS-05-2-POLITIQUE-PARCOURS.md`. Prépare les profils et parcours candidats d'enrôlement, WebAuthn, action sensible, perte et récupération. Précise origine/RP ID, UV et facteurs selon la politique, preuve indépendante et deux personnes habilitées distinctes, notification et escalade. N'accorde pas automatiquement un AAL et ne propose pas de dégradation silencieuse vers OTP/SMS. Distingue retrait du facteur et sessions ; transmets à 05.3.

## Prompt 05.3 — Tests d'abord

> En appliquant le tronc commun, suis `SS-05-3-TEST-FIRST.md`. Après mandat, écris des tests exécutables avant comportement/configuration ; en environnement valide consigne l'échec attendu du parcours nominal manquant, puis conserve les mêmes assertions pour le retest. Écris les cas négatifs avant réalisation ; un refus sûr déjà PASS ne doit pas être affaibli pour obtenir un rouge. Distingue vrai navigateur/authentificateur virtuel, authentificateur physique autorisé, double et simulation humaine ; une panne d'IdP ou d'appareil est BLOCKED. Transmets les tests et premiers résultats à 05.4.

## Prompt 05.4 — Essais synthétiques

> En appliquant le tronc commun, suis `SS-05-4-ESSAIS-SYNTHETIQUES.md`. Ne configure ou n'exécute qu'après G2 couvrant S05, prérequis S04 et tests-first. Avec identités et canaux fictifs, vérifie enrôlement, origine/RP ID et UV selon politique, perte, fraude, double contrôle, notification, refus d'un facteur retiré et parcours UX. Qualifie chaque preuve par appareil et acteurs réels ou simulés ; ne prétends pas que la révocation de session est globale ni que la conformité est établie. Ne conserve aucun secret ou donnée biométrique et n'efface aucune ressource hors mandat ; transmets à 05.5.

## Prompt 05.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-05-5-BILAN-TRANSITION.md`. Rassemble uniquement les mandats, tests et résultats effectifs ; présente les écarts, preuves physiques/virtuelles et humaine/simulée ainsi que les limites. Prépare les besoins futurs de S06 sur droits, sessions et révocation par cible sans les déclarer acquis. Ne lance pas S06 et ne crée pas son dossier détaillé ; toute approbation non documentée reste EN ATTENTE.
