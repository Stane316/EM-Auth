# Sous-sprint 05.2 — Politique MFA et parcours de récupération

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 2 h ; total 5 h, soit 1,25 journée théorique de 4 h.

## Objectif
Définir une politique candidate et des parcours synthétiques d'enrôlement, d'authentification forte, de perte et de reprise, en préservant les responsabilités et le niveau de sécurité des actions sensibles.

## Entrées
[05.1](SS-05-1-MANDAT-PREREQUIS.md), [méthodes P05](../../../EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md), [cycle de vie P06](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md), [exercices de récupération](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [parcours UX](../../../EM-AUTH/05-UX-UI/UX_SPECIFICATION.md).

## Activités
1. Identifier profils ordinaires, privilégiés et actions sensibles comme catégories à valider ; définir les points de décision sans inventer un niveau contractuel ou une liste définitive de rôles.
2. Décrire WebAuthn : origine/RP ID, challenge, vérification utilisateur et moyens réellement établis. La politique MFA doit déterminer explicitement les facteurs et UV nécessaires ; une passkey ou un geste biométrique n'atteste pas automatiquement une certification ou un AAL.
3. Définir parcours d'enrôlement : mandat, rapprochement non ambigu, bon destinataire, invitation limitée et session appropriée ; refus si invitation expirée/rejouée ou identité insuffisamment vérifiée.
4. Décrire perte et reprise sensible : preuve indépendante, initiateur et approbateur habilités distincts, invalidation si cible/canal change, retrait ou suspension de l'ancien facteur, notification et escalade. Le nouveau contact fourni par le demandeur n'est pas une preuve indépendante à lui seul.
5. Prévoir les cas : facteur absent, appareil partagé, besoin d'accessibilité, connexion interrompue, notification impossible et absence d'approbateur. L'action sensible est refusée tant que la preuve manque ; proposer une assistance sûre sans suppression de MFA.
6. Séparer retrait du credential, sessions déjà ouvertes et copies synchronisées ; préparer questions pour S06. Préciser que l'accès d'urgence exige une procédure et un mandat distincts et qu'il ne saurait contourner automatiquement la MFA.

## Contrôles et sorties
Avant revue : définir critères de cohérence avec le blueprint, REQ-13-04/05/08/09/10/20/30/31 et la sécurité utilisable. Après revue : chaque parcours comporte préconditions, acteurs, décision, échec et trace minimale, ou reste à confirmer. Livrables futurs : politique candidate, parcours et matrice d'exceptions ; transmettre à [05.3](SS-05-3-TEST-FIRST.md).

## Risques
Attribuer un AAL non démontré, considérer un canal compromis comme preuve, permettre à un même opérateur d'approuver sa propre demande ou dégrader silencieusement le facteur. Maintenir ces situations en refus/attente et tracer la décision manquante.
