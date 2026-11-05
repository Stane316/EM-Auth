# Guide — Séparation humaine et double contrôle de récupération (labo S05)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire :** ANIAMBOSSOU Stane
**Origine :** décision Q3 (04-11) — simulation de rôles au labo en attendant 2 humains habilités ; ce guide était explicitement demandé.
**Références :** [fiche mandat 05.1 §8](S05-1-FICHE-MANDAT-PREREQUIS.md) · [politique et parcours 05.2](S05-2-POLITIQUE-ET-PARCOURS.md) · [Sprint-05 §6](../README.md)

> **À lire avant tout essai de récupération.** Ce guide explique ce que la simulation au labo **prouve** et ce qu'elle **ne prouve pas**, puis liste les **réponses et constats que j'attends de vous**. Aucune donnée réelle, aucun secret (mot de passe, OTP, PIN, QR, jeton, biométrie, justificatif) ne doit figurer dans vos réponses. Identités et rôles **fictifs uniquement**.

---

## 1. Le principe : deux personnes habilitées distinctes

Une récupération sensible (perte de facteur, reprise de compte) ne doit jamais pouvoir être menée **par une seule personne de bout en bout**. La règle cible :

1. **Initiateur** (support) : reçoit la demande, collecte la **preuve indépendante**, ouvre le dossier. Il **ne peut pas approuver** son propre dossier.
2. **Approbateur** (habilité, distinct) : re-vérifie la preuve et la cible, puis approuve ou refuse. Il **ne peut pas être l'initiateur** du même dossier.
3. Le système **refuse techniquement** `initiateur == approbateur` (même compte, même session), et refuse tout approbateur **non habilité**.
4. Chaque décision laisse une **trace minimale expurgée** (qui, quand, quoi, décision — jamais de secret).

**Point clé anti-fraude :** un **nouveau contact fourni par le demandeur** (nouveau numéro, nouvelle adresse) n'est **pas** une preuve indépendante. La preuve doit venir d'un **canal préexistant et vérifié** (registre interne, entretien de vérification selon procédure, justificatif contrôlé par l'approbateur — jamais archivé en clair dans nos preuves).

## 2. Ce que la simulation au labo prouve / ne prouve pas

| Aspect | Simulation labo (vous jouez les 2 rôles avec 2 comptes fictifs) | 2 humains réels habilités (exigé avant pilote) |
|---|---|---|
| Règle technique `initiateur ≠ approbateur` | **PROUVÉ si testé** : le système refuse, la trace existe | Idem + pratique réelle |
| Refus d'un approbateur non habilité | **PROUVÉ si testé** | Idem |
| Indépendance de jugement (l'approbateur peut dire non) | **NON PROUVÉ** — un seul cerveau décide | À démontrer (habilitations, formation, supervision) |
| Résistance à la pression/social engineering | **NON PROUVÉ** | À exercer (exercices P06) |
| Séparation des sessions/postes | Partielle (2 comptes, 1 machine, 1 humain) | 2 personnes, 2 sessions, idéalement 2 postes |
| Habilitations nominatives | Fictives (comptes labo) | Registre réel, revue périodique |

**Conclusion à conserver dans toutes les preuves :** « séparation **technique** exercée en simulation ; séparation **humaine** non démontrée ». Le pilote réel reste **bloqué sur ce point** tant que 2 humains habilités distincts ne sont pas désignés et vérifiés.

## 3. Déroulé de la simulation (quand 05.4 sera autorisé et exécuté)

Comptes fictifs prévus (aucun n'existe encore) :

| Compte fictif | Rôle | Habilitation récupération |
|---|---|---|
| `support-init.lab` | Initiateur | Initier uniquement |
| `support-appro.lab` | Approbateur | Approuver uniquement (pas son propre dossier) |
| `alice.lab` | Demandeuse (a « perdu » son facteur virtuel) | Aucune |
| `admin.lab` | Profil à privilèges P2 — actions sensibles, UV et fraîcheur (parcours B de 05.2) | Aucune sur la récupération |
| `mallory.lab` | Usurpateur (tente la fraude) | Aucune |

Séquences à observer (scénarios du plan S05) :

- **S05-T07 (cœur du double contrôle)** : vous initiez avec `support-init.lab`, puis tentez d'approuver **avec le même compte** → attendu : **REFUS** tracé. Puis vous approuvez avec `support-appro.lab` → attendu : autorisé **seulement si** preuve indépendante présente.
- **S05-T06 (preuve non indépendante)** : `mallory.lab` demande la récupération d'`alice.lab` en fournissant un « nouveau contact » → attendu : **REFUS/SUSPENSION**, aucune liaison de facteur.
- **S05-T08 (notification impossible)** : perte légitime d'`alice.lab`, canal de notification fictif en échec → attendu : reprise **après preuve + double contrôle uniquement**, échec de notification **tracé et escaladé**.

## 4. Réponses attendues de votre part (maintenant, avant 05.3/05.4)

Répondez par écrit (dans le chat ou un fichier texte, sans secret) :

| # | Question | Pourquoi |
|---|---|---|
| **R1** | Confirmez-vous les **5 comptes fictifs** ci-dessus (noms et rôles), ou souhaitez-vous les ajuster ? | Figer les identités de test avant d'écrire les tests 05.3. |
| **R2** | Acceptez-vous que la **preuve indépendante simulée** soit une « fiche de vérification » fictive (case cochée par l'initiateur, re-contrôlée par l'approbateur), sans aucun justificatif réel ? | Définir l'objet « preuve » du labo sans donnée réelle. |
| **R3** | Pour le **pilote futur** (pas maintenant) : avez-vous identifié 2 personnes qui pourraient être habilitées (sans les nommer ici si vous préférez) ? Oui / Non / Pas encore. | Savoir si la condition « 2 humains » est planifiable ou reste un risque ouvert. |
| **R4** | Le **canal de notification fictif** du labo : acceptez-vous un simple journal local « notification envoyée / échec simulé » (aucun e-mail/SMS réel) ? | Respecter 0 € et « canaux fictifs » ; pas de service externe. |
| **R5** | Souhaitez-vous que le refus `initiateur == approbateur` soit testé **aussi** avec deux sessions du même compte (en plus du même compte dans une session) ? | Couverture du cas de contournement le plus simple. Recommandé : oui. |

## 5. Constats attendus de votre part (pendant 05.4, le moment venu)

Pour chaque séquence exécutée sur votre poste, notez dans un fichier texte (modèle ci-dessous) :

```
SEQUENCE: S05-T07 (exemple)
DATE/HEURE:
COMPTE UTILISE (fictif):
ACTION TENTEE:
RESULTAT OBSERVE (accepte / refuse / erreur):
MESSAGE AFFICHE (recopier sans secret):
TRACE VUE (oui/non, ou visible):
ECART AVEC L'ATTENDU:
RESSENTI UTILISATEUR (clair / confus / bloquant):
```

Constats spécifiques demandés :

- **C1** : le refus « même initiateur et approbateur » est-il **clair** pour l'utilisateur (message compréhensible, pas juste une erreur technique) ?
- **C2** : la **marche à suivre après refus** est-elle compréhensible (qui contacter, quoi préparer) ?
- **C3** : en jouant l'approbateur, avez-vous eu **assez d'informations non sensibles** pour décider (cible, preuve, historique) sans voir de secret ?
- **C4** : la simulation vous a-t-elle semblé **facile à contourner humainement** (notez comment — sans l'exploiter sur des systèmes réels) ? Ces notes alimenteront les exercices du pilote.
- **C5** : charge/temps approximatif de la procédure complète (initier → vérifier → approuver) : est-ce tenable pour un support réel ?

## 6. Règles d'arrêt spécifiques récupération

Arrêt immédiat si : une **donnée réelle** apparaît (justificatif, numéro, e-mail réel) ; un **canal réel** est sollicité (e-mail/SMS/appel) ; le demandeur fictif tente d'utiliser un contact **hors labo** ; une **suppression** de compte/facteur/volume est demandée hors mandat ; le facteur ou la session se comporte de façon inattendue (suspicion de contournement) → **geler, tracer, me transmettre le constat**.

## 7. Transmission

Vos réponses **R1–R5** → intégrées au contrat de tests **05.3** (sur feu vert distinct). Vos constats **C1–C5** → preuves **05.4** puis bilan **05.5**. La question « 2 humains habilités » reste **ouverte et bloquante pour le pilote**, jamais pour le labo synthétique.
