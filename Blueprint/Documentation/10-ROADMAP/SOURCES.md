# Sources, dates et limites
[Accueil](README.md) · consultation 28-10-2026 (pages dynamiques, à revalider avant usage). Registre antérieur complet : [P01–P18](../00-GOVERNANCE/SOURCE_REGISTER.md). Sauf mention « extrait », texte consulté via extraction de page ; les tarifs ne sont ni devis ni engagements.

| Source | Information utile | Limite |
|---|---|---|
| [Keycloak configurations](https://www.keycloak.org/server/supported-configurations) | 26.8.1 affiché, Java supportés, image OpenJDK 21, PostgreSQL 18 à 14 | Page latest évolutive ; vérifier matrice de la version retenue. |
| [Keycloak conteneurs](https://www.keycloak.org/server/containers) | Configuration et dimensionnement, besoin de limite mémoire | Exemples ne sont pas configurations de production EM-AUTH. |
| [Keycloak 26.7.5](https://github.com/keycloak/keycloak/releases/tag/26.7.5) | Exemples de nombreux correctifs de sécurité | Pas démonstration qu'une version ultérieure est exempte de CVE. |
| [PostgreSQL versioning](https://www.postgresql.org/support/versioning/) | 18 supporté ; 14 fin 12-11-2026 ; politique 5 ans | Version mineure affichée peut changer ; revue à la date d'achat/déploiement. |
| [Node releases](https://nodejs.org/en/blog/release) | Ligne 24 LTS ; versions évolutives | Vérifier date de publication du patch et support exact au moment d'utiliser. |
| [Express support](https://expressjs.com/en/support/) | Express 5 pris en charge | Dépendances et patch exacts à examiner. Extrait. |
| [Express CVE-2026-111181](https://expressjs.com/en/blog/2026-10-28-cve-2026-111181/) | Correctif body-parser 2.4.0, option `inflate:false` temporaire | État au 28 octobre ; aucune vulnérabilité d'un système inexistant n'est affirmée. |
| [openid-client changelog](https://github.com/panva/openid-client/blob/main/CHANGELOG.md) | v6, ESM et Node 20+ ; changements de sécurité fonctionnels | Extrait ; pin/version et intégration à vérifier. |
| [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) | AAL2 : option résistante au phishing ; référence technique | Ce n'est ni obligation béninoise automatique, ni certification de produit. |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | Bonnes pratiques de sécurité OAuth | Traduction en exigences et essais nécessaires. |
| [GitHub pricing](https://github.com/pricing) | Free $0, 2 000 min/mois ; Team $4/utilisateur/mois affiché | Limites, dépôts, taxes et conditions à vérifier au contrat. |
| [GitHub branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule) | Protection classique privée : pas GitHub Free | Extrait ; fonctions exactes selon plan. |
| [GitHub environnements](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) | Disponibilité des protections varie selon plan/dépôt | Extrait ; ne pas supposer réviseurs de déploiement privés inclus dans Team. |
| [Hetzner Cloud](https://www.hetzner.com/cloud/) | Page : 6,49 € HT Regular Performance ; calculateur ambigu | Exemple de marché, non dimensionné, fournisseurs et région non sélectionnés. |
| [Let's Encrypt FAQ](https://letsencrypt.org/docs/faq/) | Certificats DV sans frais ; renouvellement | Extrait ; domaine et exploitation restent à financer. |
| [Cloudflare email](https://developers.cloudflare.com/email-service/platform/pricing/) | 3 000 emails puis $0,35/1 000 sur plan payant | Prix du plan, intégration et disponibilité non établis. |
| [Twilio Bénin](https://www.twilio.com/en-us/sms/pricing/bj) | Exemple $0,2985/segment sortant | Extrait ; supplément opérateur, devise, réglementation et taxes à confirmer ; pas choix produit. |
| [SGG recherche lois](https://sgg.gouv.bj/recherche/?type=loi&begin=&end=&keywords=Code+du+num%C3%A9rique) | Références des lois 2017-20 et 2020-35 | Extrait moteur ; texte consolidé à jour et obligation précise non établis ; conseil juridique local requis. |

**Niveau de preuve :** documentation éditeur pour caractéristiques et prix affichés ; externe sans contrat ni essai. Aucune donnée de terrain, mesure de performance, audit indépendant ou décision d'autorité de protection n'est inventée.
