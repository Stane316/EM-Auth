# P17 — Guide d’exploitation et de réponse
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Incidents et procédures](INCIDENT_AND_RECOVERY_RUNBOOKS.md) · [Mesure et coûts](SERVICE_LEVELS_AND_ECONOMICS.md) · [Exercices](OPERATIONS_EXERCISES.md) · [Bilan](../00-GOVERNANCE/P17_PHASE_REPORT.md) · [Sources P17](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p17). Dépendances [P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md), [P10](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md), [P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md), [P15](../06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md), [P16](../07-ENGINEERING/TEST_STRATEGY.md).

## 1. Décision et limites
**DEC-21 RECOMMANDÉ :** comparer l’existant renforcé et un environnement dédié sous contrôle client, puis managé/SaaS/hybride selon le cas ; ne retenir une option de service que si propriétaire, opérateur et suppléant mandatés, couverture, coûts complets, sécurité, contrôle de retrait, restauration et procédures d’incident sont démontrés. Prévoir sauvegarde protégée isolée ou hors ligne adaptée au risque, reprise exercée et réconciliation des changements d’accès avant réouverture. Service et scénarios restent des propositions, pas des engagements ni une décision fournisseur.

Aucun client, effectif, opérateur, horaire, hébergeur, budget, SLO/SLA, RTO/RPO ou politique de support n’est connu. Le directeur indique qu’il dispose d’un domaine, prévoit un sous-domaine et compte gérer l’hébergement et ses coûts : cela ne désigne pas automatiquement l’opérateur, la couverture ou l’infrastructure. Aucun système n’est observé, aucune restauration, mesure ou intervention n’a eu lieu. Pas de promesse hors ligne, de sécurité, de disponibilité ou de conformité juridique. Les seuils chiffrés, moyens et responsabilités se définissent avec le cas réel, lors de l’arbitrage global ; cette incertitude ne bloque pas la suite de recherche.

## 2. Dépendances et responsabilités candidates
Chaque fonction ci-dessous exige **un titulaire nommé, un suppléant, ses permissions et un canal de contact vérifié**, à renseigner dans une annexe contractuelle séparée ; pas de coordonnées inventées. R = réalise ; A = responsable de décision candidate ; C = consulté. Aucun rôle juridique n’est inféré de ce RACI. Si une fonction A ou un relais critique manque, service réel non prêt.

| Fonction | A candidat | R candidat | C / dépendances et garde-fou |
|---|---|---|---|
| Périmètre, criticité et droits métier | Propriétaire métier du client | Autorité habilitée du client | EM si mandatée ; propriétaire RP/API demeure responsable des autorisations métier. |
| Sécurité, priorisation, isolement d’incident | Responsable sécurité de l’organisation compétente | Opérateur habilité | Propriétaire application, fournisseur et conseil ; autorité d’action et suppléant à établir. |
| Exploitation IdP/BFF/serveur, mises à jour et surveillance | Propriétaire du service désigné | Opérateur désigné ; EM seulement si mandatée | IdP, DNS/TLS, réseau, application, base et fournisseur d’alertes ; ne pas supposer responsabilités fournisseur. |
| Sauvegarde et restauration | Propriétaire des données ou service désigné | Opérateur de sauvegarde séparé selon risque | Custodien clés, application, source d’identité, preuve post-sauvegarde et autorité de réouverture. |
| Gestion du domaine et hébergement | Titulaire contractuel désigné | Titulaire ou prestataire mandaté | Directeur prévoit de les gérer ; renouvellement, récupération du compte, coûts et prestataires à préciser. |
| Accès privilégié et facteur d’urgence | Propriétaire sécurité désigné | Opérateur autorisé avec double contrôle selon P06 | Aucun compte partagé ordinaire ; moyen fort et indépendant des dépendances qu’il doit secourir. |
| Qualification données personnelles et notification | Responsable de traitement **à qualifier selon les faits** | Équipe mandatée / DPDP si désigné | Conseil local et autorité compétente ; sous-traitant informe responsable sans délai selon texte applicable vérifié. |
| Communication client et relais support | Responsable de service désigné | Support mandaté | Horaires, identité, canal alternatif, accessibilité et escalade contractuels. Ne jamais demander de secrets. |
| Prix, facturation et décisions de risque | Partie qui commande / finance à déterminer | Directeur et/ou client selon convention | EM prépare TCO si mandatée ; aucun mandat financier présumé. |

**Cartographie à remplir avant pilote :** source des identités et contacts d’autorité, IdP et application/RP/API et propriétaires ; DNS et certificats, accès réseau/électricité, sauvegardes et stockage, clés et service de secrets, journaux et collecte, CI et registre d’artefacts, dispositif de support/notification, prestataires et sous-traitants, pays et accès distants. Cartographier les chemins d’accès, dépendances circulaires et moyens d’urgence ; une même panne affectant production, sauvegarde et contact invalide l’indépendance. L’inventaire doit préciser ce qui relève d’EM, du client et de chaque fournisseur.

## 3. Organisation opérationnelle
| Activité | Rythme candidat à contractualiser | Contrôle et preuve, sans date ou fréquence inventée |
|---|---|---|
| Santé du service et surveillance | Pendant les plages de couverture négociées et selon criticité | Tableau des alertes, collecte et réception vérifiées ; signal manquant = INCONNU, pas service sain. |
| Comptes et privilèges | À chaque changement et revues périodiques définies | Mandat, moindre privilège, retrait par cible et rapport d’écarts ; pas de compte humain partagé courant. |
| Correctifs, dépendances et certificats | Selon risque, fin de support, alertes et fenêtre convenue | Inventaire de versions/avis, test P16, approbation, promotion de l’artefact testé, preuve de retour arrière. |
| Sauvegardes et exercice de restauration | Politique liée aux RPO/RTO et menace, à décider | Vérifier **restauration réelle**, intégrité, clés, réconciliation et refus des droits révoqués ; un job vert ne suffit pas. |
| Secrets et clés | Inventaire, expiration et rotation selon type, usage et risque | Droits, propriétaires, dépendances, révocation effective, récupération et vérification de lecture des archives légitimes. |
| Revue d’incidents et support | Dès signalement, escalade et traitement suivant contrat | Suivi daté, responsable, état, communication et retour d’expérience, sans secrets. |
| Test de sortie et accès d’urgence | Périodicité et conditions à convenir | Export et ré-enrôlement fictifs ; indépendance et traçabilité du secours, pas de désactivation générale MFA. |

## 4. Comparaison opérationnelle
| Modèle | Bénéfice conditionnel | Risques, invalidation et coûts à comparer |
|---|---|---|
| D0 existant renforcé | Utiliser processus et compétences déjà présents si qualifiés. | Contrôle et retrait non prouvables, pas de support ou de sauvegarde restaurable invalident ; inclure frais de correction et exploitation existants réellement évitables. |
| D1 dédié sous contrôle client | Contrôle sur périmètre et isolation possibles ; propriétaire de l’environnement peut être distinct de l’opérateur. | Disponibilité électrique/réseau, compétences, astreinte, sauvegarde, mises à jour et fournisseur ; site unique ne démontre pas résilience. |
| D2 hébergé/managé | Délégation partielle de maintenance selon contrat. | Coût récurrent, accès et sous-traitants, bande passante, sortie, responsabilité résiduelle ; invalide si transfert ou continuité requis non démontrés. |
| D3 SaaS | Moins d’administration de certaines couches selon contrat et capacités. | Réseau, export, logs, politiques, récupération et support conditionnés à l’offre ; le SLA fournisseur ne couvre pas automatiquement le parcours complet. |
| D4 hybride | Transition ou réutilisation possibles sous contrôle. | Synchronisation, flux transfrontières, dépendances et responsabilité partagée ; incohérence de retrait et coût supplémentaire peuvent invalider. |

Aucune option n’est présumée économiquement supérieure ou compatible. Des contrôles essentiels sont non négociables ; un score économique ne compense pas un échec critique. Coûts détaillés et mode de comparaison dans [P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) et [P17](SERVICE_LEVELS_AND_ECONOMICS.md).

## 5. Supervision et alertes
**Signal → qualification → propriétaire → action → clôture ou escalade**, journal expurgé à chaque étape. Concevoir au minimum : disponibilité du parcours complet par sonde synthétique autorisée, échecs d’authentification et abus sans énumération, changements privilégiés, récupération et perte de facteur, retrait en attente/échec et vérification par cible, panne de collecte, expiration de certificat, accès et rotation de clés, erreurs de sauvegarde/restauration, saturation et dérive des coûts. Seuils, agrégation et destinataires restent à fixer à partir de mesures, risque et contrat ; pas de numéro ou rythme inventé. Faible trafic : une fraction seule peut être trompeuse ; compléter avec une sonde et contrôle de silence, sans fausser les événements utilisateurs.

Pas de secret, code d’autorisation, cookie, OTP, preuve MFA ou jeton dans alertes, URL, tickets et journaux. Minimiser identifiants, vérifier accès, horloge, protection, rétention et traitement P03 ; superviser également le collecteur et vérifier qu’une alerte arrive au relais. Éviter l’appel automatique aux utilisateurs avec des liens ou la divulgation de comptes. L’accès au support se fait via canal enregistré et vérifié ; assistance ne demande jamais mot de passe, code, PIN, capture de QR ou clé.

## 6. Portes avant production
1. Périmètre/mandats, configuration et protocoles réels, opérateurs et suppléants compétents, accès, support et fournisseur contractés ; analyse juridique P03 et autorisations applicables, pas de données réelles avant portes.
2. P16 : revue de sécurité indépendante, tests et corrections, artefact et configuration qualifiés ; compatibilité et interop selon P09/P15, tests UX P14.
3. Couverture, alertes effectives, seuils de retrait et de service par cible définis et mesurables ; RTO/RPO et obligations contractuelles établis, sans déduire performance de l’offre.
4. Exercice autorisé de sauvegarde et **restauration de bout en bout**, clés, dépendances et réconciliation de retraits/facteurs/sessions ; refus observé par cible et preuve de réouverture contrôlée, écart non résolu = non prêt.
5. Exercice incident/support et moyens de secours vérifiés ; notifications et rôle légal confirmés par conseil local ; coût complet, financement, risques résiduels et sortie examinés.

[Exercices OP17](OPERATIONS_EXERCISES.md) sont NON EXÉCUTÉS. Clôture P17 documentaire uniquement ; la production requiert restauration et procédure effectivement exercées, sans présumer succès. P18 peut avancer en parallèle sous hypothèses ; effort L, ni durée ni devis.
