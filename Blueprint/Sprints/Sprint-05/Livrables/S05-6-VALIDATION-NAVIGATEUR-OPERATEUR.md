# S05.6 — Validation navigateur déclarée par l'opérateur

**Date de la déclaration :** 8 novembre 2026
**Source :** compte rendu oral de l'utilisateur, opérateur du poste `C:\Users\HP\Downloads\EM Auth`
**Référentiel :** [guide v3.0](S05-GUIDE-SEPARATION-HUMAINE.md), étapes B0bis à B8
**Autorisation associée :** l'utilisateur déclare les validations prêtes et donne son feu vert pour la suite.

> **⚠ RECTIFIÉ LE 09-11-2026 — lire [S05-7](S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md) avant ce document.**
> Deux captures transmises contredisent partiellement la déclaration ci-dessous : **B0ter est BLOCKED**
> (cérémonie WebAuthn interrompue, `NotAllowedError`, boîte Sécurité Windows visible) et **B0bis non
> effectif**. À l'inverse, **B2 et B6 passent au niveau capturé**. B5 est confirmé sur `support-init.lab`
> et B8 confirmé par l'opérateur. **Ce document est conservé en l'état comme trace de la déclaration
> initiale ; les verdicts qui font foi sont ceux de S05-7.**

---

## 1. Niveau de preuve — à lire avant le tableau

| Niveau | Définition | Statut ici |
|---|---|---|
| **P1 — Logique (doubles)** | Assertions exécutées par script, sortie archivée | ACQUIS — 51 tests, 45 succès / 6 non exécutés |
| **P2 — HTTP réel** | Requêtes réelles contre le BFF, sortie archivée | ACQUIS — 10/10 conformes, sandbox et poste |
| **P3 — Navigateur réel** | Cérémonie et écrans joués dans un navigateur | **DÉCLARÉ PAR L'OPÉRATEUR** — non capturé par script |
| **P4 — Séparation humaine** | Deux personnes physiques habilitées distinctes | **NON DÉMONTRÉ** — inchangé |

**Ce document enregistre une déclaration, pas une capture.** Aucune sortie horodatée par script
n'a été produite pour la session navigateur. Les verdicts ci-dessous portent donc la mention
« déclaré conforme » et non « PASS archivé ». La consolidation en preuve archivée est décrite en §5.
Cette distinction est maintenue volontairement : elle ne retire rien à la déclaration de
l'opérateur, elle en qualifie simplement le degré de traçabilité.

## 2. Confrontation déclaration / messages attendus

Les messages attendus sont ceux du contrat `app/fixtures/s05-messages.json`, tels que repris par le
guide. La colonne « rapporté » reproduit le propos de l'opérateur.

| Étape | Message attendu (contrat) | Rapporté par l'opérateur | Verdict |
|---|---|---|---|
| **B0bis** — authentificateur virtuel | Authentificateur `ctap2` / `internal`, compteur de credentials à 0 | Authentificateur virtuel activé, protocole et transport définis, environnement d'authentification virtuelle activé | **Déclaré conforme** |
| **B0ter** — enrôlement WebAuthn | `Facteur enrole pour ce compte. Aucune autre identite n'a ete modifiee.` | « J'ai ouvert un facteur, les réponses obtenues sont celles qui sont attendues » | **Déclaré conforme — libellé exact non cité** (voir §4, point 1) |
| **B1** — ouverture du laboratoire | Titre `EM AUTH - Laboratoire MFA (fictif)`, HTTP 200 | Navigateur ouvert, connexion effectuée, réponses attendues | **Déclaré conforme** |
| **B2** — session initiateur | `Dossier de recuperation ouvert. En attente de preuve independante et d'un approbateur distinct.` | Avec `support-init.lab`, URL `/lab/support/ouvrir` → « dossier de récupération ouvert », verdict conforme | **Déclaré conforme** |
| **B3** — session approbateur | `Recuperation approuvee par un approbateur distinct. Un nouvel enrolement peut etre propose.` | Avec `support-appro.lab` → « récupération approuvée par l'approbateur distinct », double contrôle appliqué | **Déclaré conforme** |
| **B4** — R5, même compte 2ᵉ session | `Vous avez initie ce dossier : vous ne pouvez pas l'approuver. Un autre approbateur habilite est requis.` | Avec `support-init.lab` en 2ᵉ session, `/lab/support/approuver` → « Vous avez initié ce dossier… » | **Déclaré conforme — R5 résiste au changement de session** |
| **B5** — nouveau contact non probant | `Un nouveau contact fourni par le demandeur n'est pas une preuve independante. Dossier suspendu.` | Message cité mot pour mot, « effectivement » | **Déclaré conforme — attribution du compte à corriger** (voir §3) |
| **B6** — notification impossible | `Notification impossible. Incident trace et escalade.` | Case cochée, message obtenu ; journal consulté : lignes horodatées, sans secret, aucun e-mail ; logs également lus dans un second terminal | **Déclaré conforme — double contrôle écran + fichier** |
| **B7** — poste partagé | `Session fermee. Aucune donnee du compte precedent n'est accessible.` | Avec `alice.lab`, session fermée puis onglet « action sensible » : aucune information visible | **Déclaré conforme** |

**Numérotation.** L'opérateur a désigné « B1 » l'étape `/lab/support/ouvrir` avec `support-init.lab`.
Dans le guide, cette étape est **B2** ; B1 est la simple ouverture de `/lab`. La correspondance
ci-dessus est faite par URL et par message, non par le numéro annoncé. Aucune étape n'est comptée
deux fois.

## 3. Écart documentaire corrigé — le cas B5

L'opérateur a attribué B5 au compte `mallory.lab`. Or le contrat d'habilitation est sans ambiguïté :

| Compte | Peut initier | Peut approuver |
|---|---|---|
| `alice.lab` | non | non |
| `admin.lab` | non | non |
| `support-init.lab` | **oui** | non |
| `support-appro.lab` | non | **oui** |
| `mallory.lab` | non | non |

`openRecovery()` exige `session.canInitiateRecovery === true` **avant** tout examen de la preuve.
Avec `mallory.lab`, le refus aurait donc été `RECOVERY_INITIATOR_NOT_AUTHORIZED`
(« Ce compte n'est pas habilite a ouvrir un dossier de recuperation. Demande refusee. »), et non le
message anti-fraude. Le message rapporté mot pour mot étant celui de
`RECOVERY_NEW_CONTACT_NOT_PROOF`, la séquence a nécessairement été jouée avec un initiateur
habilité, soit `support-init.lab`.

**Origine probable de la confusion : défaut du guide.** Le tableau récapitulatif C indiquait
`mallory.lab` pour B5, alors que le texte détaillé de B5 prescrivait `support-init.lab`.

**Correctif appliqué le 08-11-2026 :** tableau C corrigé ; création d'une étape distincte **B5bis**
couvrant le refus d'habilitation avec `mallory.lab`. **Aucun code, aucun test et aucune assertion
n'ont été modifiés.** Le comportement observé reste un refus sûr dans les deux cas.

## 4. Points non couverts par la déclaration — à confirmer

Ces éléments ne sont **pas** considérés comme acquis. Ils ne sont pas non plus déclarés en échec :
ils sont **non renseignés**.

| # | Point | Étape | Pourquoi cela compte |
|---|---|---|---|
| 1 | Libellé exact d'enrôlement et valeur `UV obtenue : true` | B0ter | D3 impose UV `required`. Sans la valeur lue, l'exigence de vérification utilisateur n'est pas tracée. |
| 2 | Action sensible autorisée après enrôlement (`Action sensible autorisee : preuve forte et fraiche verifiee.`) | B0ter §4 | C'est le parcours positif de la preuve fraîche (D2). B7 n'en couvre que le versant refus. |
| 3 | Refus de l'OTP seul (`Un code a usage unique seul ne suffit pas…`) | B0ter §5 | Refus négatif structurant de REQ-13-05. |
| 4 | Bandeau `Separation technique exercee en simulation ; separation humaine non demontree.` | B3 | Ce bandeau est la limite opposable à toute lecture surinterprétée du double contrôle. |
| 5 | Arrêt non destructif, volume `emauth_bench_pgdata` conservé | B8 | Garantie de non-destruction ; aucun `-v` ne doit avoir été employé. |
| 6 | Compte réellement utilisé en B5 | B5 | Voir §3 : `support-init.lab` attendu, `mallory.lab` relève de B5bis. |

## 5. Consolidation en preuve archivée

La déclaration reste valable telle quelle. Pour la porter au niveau de preuve archivé, deux éléments apportent
des traces objectives sans rejouer la cérémonie :

1. **Journal local** — `app/lab-journal-s05.log` contient les décisions et l'escalade observées en B6.
   Sa copie horodatée et expurgée constitue une trace objective de la session.
2. **Rejeu des suites et des essais HTTP** — confirme que les refus sûrs ne sont pas affaiblis depuis
   la session navigateur.

Le script de capture est fourni à l'opérateur ; il produit un `.txt` versionnable. La cérémonie
WebAuthn elle-même ne se rejoue pas par script : sa trace archivée est soit une copie d'écran
expurgée, soit la fiche de constat §D du guide renseignée.

## 6. Ce que cette validation démontre — et ne démontre pas

**Démontré sur déclaration opérateur, en navigateur réel, sur données fictives :**
enrôlement d'un facteur via authentificateur virtuel ; ouverture de dossier par un initiateur
habilité ; approbation par un rôle distinct ; refus de l'auto-approbation depuis une seconde session
du même compte ; refus d'un contact fourni par le demandeur comme preuve ; escalade sur notification
impossible avec journal sans secret ; absence de données résiduelles après fermeture de session.

**Non démontré, inchangé :**
- **Séparation humaine réelle** — un seul opérateur a joué les deux rôles via le sélecteur fictif.
  Conformément à DEC-04, la simulation de rôles ne vaut pas séparation de deux personnes habilitées.
  Le pilote réel reste soumis à cette condition.
- **Authentificateur physique** — aucun matériel testé, aucun achat autorisé.
- **Résistance à l'hameçonnage en conditions adverses** — la cérémonie virtuelle ne constitue pas un
  test d'hameçonnage.
- **Accessibilité / WCAG** — non évaluée.
- **AAL et conformité** — aucun niveau attribué, aucun référentiel revendiqué.
- **Révocation des sessions, jetons et copies synchronisées** — hors périmètre S05, objet de S06.
  Retirer un facteur ne révoque pas les accès déjà émis.

## 7. Portée de l'autorisation reçue

L'utilisateur autorise la poursuite. Cette autorisation est enregistrée comme portant sur
**l'ouverture du sprint S06 dans le périmètre laboratoire synthétique**, à périmètre technique
inchangé : réseau local, données fictives, aucune dépense, arrêt non destructif.

Elle **n'étend pas** l'autorisation au pilote, à G3 et au-delà, ni à la production.

**Décision de périmètre associée, énoncée par l'utilisateur :** les travaux portent sur la **logique**.
L'interface visuelle n'est pas prête et n'est pas engagée à ce stade. Ce choix est cohérent avec le
plan : l'interface cible et le MVP relèvent de S09. Aucun travail d'interface n'est entrepris en S06.
