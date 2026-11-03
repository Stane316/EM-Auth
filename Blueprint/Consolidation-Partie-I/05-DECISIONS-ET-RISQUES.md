# Décisions, divergences, risques et questions ouvertes

[Retour à la référence globale](00-REFERENCE-GLOBALE-EM-AUTH.md) · La [source officielle](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) prévaut. Les statuts ci-dessous portent sur le contenu exprimé, non sur sa réalisation. Registres antérieurs : [décisions P01–P18](../../EM-AUTH/00-GOVERNANCE/DECISION_REGISTER.md), [questions](../../EM-AUTH/00-GOVERNANCE/OPEN_QUESTIONS.md), [risques](../../EM-AUTH/00-GOVERNANCE/RISK_REGISTER.md).

## 1. Registre consolidé

| ID | Sujet / décision et source | Alternatives / justification | Conséquence et statut | Date et réexamen |
|---|---|---|---|---|
| C01 | Référence PDF v3 approuvée, p. 1–14 ; confirmation utilisateur | Anciennes versions conservées en historique ; priorité documentaire explicite. | **VALIDÉ** comme référence ; pas d'autorisation générale. | Document daté 1-11-2026 ; date exacte d'approbation inconnue ; nouvelle validation pour modification importante. |
| C02 | 1 organisation + 1 application web interne, PDF p. 4–6 | Multi-tenant/HA et SAML différés ; réduit complexité initiale. | **VALIDÉ** comme première cible ; aucune organisation réelle identifiée. | Réexamen si cas réel non intégrable ou nouvelle validation. |
| C03 | Keycloak 26.x/Postgres 18.x et BFF Node 24/TS/Express 5/openid-client 6, UI React 19/Vite, p. 8 | Alternatives gérées étudiées ; ne pas remplacer la pile sur préférence. | **VALIDÉ** en familles cibles ; patch/digest et déploiement **À VÉRIFIER**. | 1-11-2026 ; réexaminer avis, compatibilité et accord en cas de changement. |
| C04 | OIDC Code + PKCE, droits contrôlés par la ressource ; PDF p. 4–9 | SAML hors lot, annuaire non remplacé ; responsabilité métier maintenue. | **VALIDÉ** comme principe ; application et interfaces réelles **À DÉCIDER**. | À qualifier avant intégration. |
| C05 | WebAuthn résistant au phishing pour privilégiés et sensible ; récupération avec preuve indépendante et double contrôle ; PDF p. 4–6 | Pas de repli silencieux OTP/SMS ; accès ordinaire proportionné. | **VALIDÉ** comme exigence, facteurs/appareils et effectifs **À VÉRIFIER**. | Avant pilote et lors de changement de profils. |
| C06 | 36 exigences et critères prévisionnels PDF p. 5–8, 12–13 | Anciens tableaux P13 détaillent, mais PDF prévaut. | **VALIDÉ** comme cadre ; scénarios et résultats **NON EXÉCUTÉS**. | Revoir critères après mesures ; pas d'affirmation de conformité actuelle. |
| C07 | Roadmap S01–S12, 286 h estimées ; PDF p. 10–11 et confirmation utilisateur | Ordre et estimations initiales conservés. | **VALIDÉ** comme plan ; sprints **non attestés exécutés**. | Réviser calendrier/périmètre uniquement après proposition et accord. |
| C08 | Support, RTO/RPO, SLO/SLA, rétention, délai retrait/fraîcheur | Dépend de criticité et mesures. | **À DÉCIDER** ; cible inobservée = INCONNU. | Avant service réel ou pilote selon besoin et contrat. |
| C09 | Domaine, région, hébergeur, financement, exploitation | Comparaison TCO et sécurité ; aucune identité fournisseur établie. | **À DÉCIDER** ; domaine envisagé ne prouve pas infrastructure. | Avant frais, données et exposition. |
| C10 | Client/application, contrat, base légale et transfert | Qualification par responsable et conseil ; consentement non automatique. | **À DÉCIDER** ; aucune partie/autorisation réelle présumée. | Avant données et accès réels. |
| C11 | Politique Git : branche dédiée, aucune PR | Collaboration branche indépendante et revue des différences. | **VALIDÉ** par instruction utilisateur ; dépôt/permissions **À VÉRIFIER**. | Dépôt et droits réels avant branche ou push. |
| C12 | Ressources EM-Cloud Secure | Outils UI/OWASP à évaluer ; Better Auth/Fastify alternatives non adoptées. | **PROVISOIRE** comme pistes, pas comme nouveau besoin. | Revoir uniquement sur bénéfice, risque, coût et accord pertinents. |
| C13 | Ancien statut « aucun cahier ou choix de stack approuvé » dans P13 et plans | Historiquement exact avant la v3, pas situation actuelle. | **REMPLACÉ** pour le cahier officiel et ses choix explicites ; autres inconnues restent ouvertes. | Réconcilier progressivement les sprints en partie II, sans effacer l'historique. |

## 2. Contradictions et propositions de résolution

| ID | Sources et divergence | Résolution / réserve |
|---|---|---|
| X01 | Rapports P13/P15/P18 et prompts S01–S12 déclarent cahier/stack non approuvés ; PDF v3 approuvé et notice établissent aujourd'hui le contraire. | Distinguer ancien cahier soumis et nouveau PDF approuvé ; anciennes mentions historiques, ne pas les appliquer à v3. Réviser plans sous accord en partie II. |
| X02 | Roadmap historique J0 dit non obtenu ; notice constate G0 documentaire atteint. | Les deux ne sont pas équivalents : validation roadmap + modèle satisfaits ; droits/périmètre et autres conditions J0 restent à vérifier. Pas de franchissement présumé. |
| X03 | Source Cloud Secure suggère Better Auth/Fastify et déconseille Keycloak pour son projet ; PDF EM AUTH retient Keycloak/Express. | Projets distincts ; conserver décisions PDF. Toute substitution est une proposition motivée à approuver, pas une correction automatique. |
| X04 | PDF prévoit nouvelle connexion « immédiatement » refusée et retrait par cible dans délai convenu ; anciennes discussions sans seuil numérique. | Appliquer l'exigence immédiate du PDF et la mesurer à partir d'une définition et horloges arrêtées ; délais des autres cibles restent à convenir. Ne pas inventer de tolérance. |
| X05 | « 0 local » et ressources locales S01–S06 peuvent sembler coût nul. | Pas de nouvelle dépense **prévue si** moyens disponibles et autorisés ; énergie, réseau, temps et outils restent des coûts à qualifier. |
| X06 | Détecteur système `file` a affiché 49 pages ; lecteur PDF extrait 14 pages, pagination du PDF 14. | Retenir 14 pages physiques selon lecteur PDF et pagination interne ; signaler désaccord du détecteur, aucune page supprimée. |

## 3. Risques et réponses

Probabilité et impact ne sont pas chiffrés faute de mesures ; `INCONNUE` signifie non évalué, non faible. Mesures proposées à examiner avec responsables.

| Risque | Probabilité / impact | Signal | Prévention / repli |
|---|---|---|---|
| Dépôt ou accès absent | INCONNUE / élevé | Git non-dépôt, permissions absentes | Obtenir chemin/droits, exporter patch ou fichiers si autorisé ; aucune opération destructive. |
| Décision historique contradictoire | INCONNUE / élevé | ancien prompt « cahier non approuvé » | Lire v3, annoter divergence, revoir plans un par un après accord. |
| Phishing/AiTM, perte de facteur ou reprise abusive | INCONNUE / élevé | OTP seul privilégié, même approbateur | WebAuthn et preuve indépendante/double contrôle ; refus et escalade si indisponible. |
| Jeton/session survit au départ | INCONNUE / élevé | RP/API accepte encore ; cache ou cible absente | Tester par cible ; INCONNU et limiter accès si non observé. |
| Restauration ressuscite droits | INCONNUE / élevé | trace post-sauvegarde manquante | Copie isolée et réconciliation indépendante ; garder les accès concernés fermés. |
| Coût, licences, quota ou abonnement inconnu | INCONNUE / élevé | devis manquant, version/prix ancien | TCO complet, vérification licence et plafond ; rester sur étude sans achat. |
| Données et transferts non qualifiés | INCONNUE / élevé | acteurs, pays ou base non établis | Données synthétiques, conseil compétent, mandat et contrat avant réel. |
| Couverture humaine insuffisante | INCONNUE / élevé | un opérateur, pas de relève | Fixer horaires, suppléance et budget ; aucun 24/7 promis. |
| Fournisseur et composants externes | INCONNUE / élevé | CVE, fin de support, changement d'API | Épingler versions corrigées, suivre avis et réversibilité ; retester avant version. |
| Agent hors dépôt ou à permissions limitées | INCONNUE / élevé | impossible d'exécuter, accès expiré, mémoire non persistante | Checkpoints et preuves, accompagnement humain, registre de configurations ; audit en partie III. |
| Accès non maîtrisé ou faux rôle d'application | INCONNUE / élevé | bypass direct ou contrôle seulement UI | Inventaire et test côté ressource ; ne pas déclarer cible protégée. |
| Configuration hors dépôt perdue | INCONNUE / élevé | variables/console manquantes après migration | Registre sans secrets, responsable et tests de reprise. |
| Connexions intermittentes/appareils partagés | INCONNUE / moyen à élevé | session résiduelle, action sensible hors état | Tests postes et pannes ; pas de promesse offline. |
| Scope agent Windows, DLP ou multi-tenant importé | INCONNUE / moyen à élevé | tâches issues du projet Cloud mélangées | Séparer recherche complémentaire ; toute extension soumise à nouvelle décision. |

## 4. Questions ouvertes prioritaires

1. Quel dépôt et quelle branche réelle, quel OS/matériel et quelles permissions seront accessibles ? Quels contrôles CI sont possibles avec le plan de forge réellement choisi ?
2. Qui assure l'équipe, la suppléance, les deux approbateurs, l'intégration, le financement, l'hébergement et le support ?
3. Quelle organisation, quelle application et quelles voies d'accès seront autorisées au pilote ? Quels seuils de retrait, fraîcheur et appareils sont applicables ?
4. Quels traitements, finalités, durées, localisation, transferts, rôles contractuels et textes applicables sont déterminés par les responsables et conseil ?
5. Comment requalifier les anciens plans sous le cahier officiel et quelle date ou preuve d'approbation formelle peut être archivée si disponible ?
6. Quel avis humain valide la présente partie I avant de démarrer la partie II ? Aucune réponse n'est supposée.
