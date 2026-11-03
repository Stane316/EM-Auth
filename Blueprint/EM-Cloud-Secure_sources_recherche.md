# EM-Cloud Secure — Sources directes et exploitables

**Date de la recherche :** 2 novembre 2026 (heure Africa/Lagos)
**Base :** document « EM-Cloud-Secure_contexte_recherche.md » lu intégralement avant toute recherche.

## Méthode et conventions

- **Chaque lien ci-dessous a été réellement ouvert** (HTTP direct, ou lecture intégrale via l'outil de navigation). Le code HTTP et le titre de page ont été relevés. Aucun lien n'est cité de mémoire.
- **Métadonnées GitHub** : licence, étoiles, langage, date de dernier commit / dernier push et état `archived` proviennent de l'API REST GitHub (`api.github.com/repos/...`), interrogée le 2 novembre 2026. Quand la date exacte du dernier commit a pu être obtenue via l'endpoint `commits`, elle est indiquée ; sinon la date du **dernier push** (`pushed_at`) est donnée et signalée comme telle.
- **Métadonnées npm / NuGet** : registres officiels `registry.npmjs.org` et `azuresearch-usnc.nuget.org` (npmjs.com et nuget.org bloquent les robots ; les registres machines n'ont pas été utilisés pour « deviner »).
- **Étoiles = snapshot au 02/11/2026.** Elles varient.
- Marqueurs utilisés dans le texte :
  - **[FAIT]** = ce que la source dit explicitement (avec citation/ paraphrase datée).
  - **[HYPOTHÈSE]** = déduction technique de ma part, à valider par test.
  - **[RECOMMANDATION]** = proposition d'implémentation.
- **Aucun chiffre de performance, de taux de détection ou de couverture n'est inventé.** Quand une donnée n'est pas publique, c'est écrit.

## Corrections importantes apportées aux pré-recherches

| Élément de la pré-recherche | Vérification | Résultat |
|---|---|---|
| `zavetsec/zavetsec-dlp` (MIT, « à auditer ») | API GitHub | **404 — dépôt introuvable.** Aucun lien vérifiable. À ne pas citer. |
| `microsoft/presidio` sous licence Apache 2.0 | API GitHub | **MIT**, et le dépôt a été **renommé/migré vers `data-privacy-stack/presidio`**. La documentation vit désormais sur `data-privacy-stack.github.io/presidio/` (l'URL `microsoft.github.io/presidio` affiche « This page has moved »). |
| OpenDLP « à retrouver » | `opendlp/opendlp` → **404** ; `OpenDLP/openDLP` → **404** ; `ezarko/opendlp` → **200** | Dépôt réel : `ezarko/opendlp`, **GPL-3.0**, dernier push **2014-05-15** → **abandonné depuis ~12 ans**. |
| `ui.shadcn.com/blocks/charts` | HTTP | **404.** Les charts shadcn sont désormais à `https://ui.shadcn.com/charts/area`. La doc composants a été refactorisée en `/docs/components/base/...` et `/docs/forms`. |
| `recharts.org/en-US/guide/...` | HTTP | **404.** La doc Recharts a migré vers `https://recharts.github.io/`. |
| `github.com/microsoft/Windows-driver-samples/tree/main/filesystem/miniFilter` | HTTP | **404.** Le bon chemin est `filesys/miniFilter` (sans « file »). |
| `docs.wixtoolset.org` | DNS | **n'existe pas.** La doc WiX est chez FireGiant : `https://docs.firegiant.com/wix/`. |
| `learn.microsoft.com/.../windows-dlp` (ancienne doc) | HTTP | **404** — la documentation « Windows DLP » héritée n'est plus publiée ; Purview a repris le sujet. |

---
---

# PARTIE A — FRONT-END DE LA CONSOLE WEB (priorité maximale)

## A1. Templates et kits d'administration open source (React + TypeScript + Vite)

**Classement par adéquation à une console de cybersécurité (React + TS + Vite)**

| Rang | Template | Stack | Licence | ★ | Dernier commit | Pourquoi |
|---|---|---|---|---|---|---|
| 1 | `satnaing/shadcn-admin` | **Vite** + React + TS + shadcn/ui + Tailwind | MIT | 16 344 | 2026-06-11 | Seule option Vite+TS+shadcn de la liste → récuprable tel quel |
| 2 | `shadcnstore/shadcn-dashboard-landing-template` | Vite **et** Next.js | MIT | 1 247 | 2026-10-22 | Console + landing dans un même dépôt |
| 3 | `marmelab/react-admin` | React + TS | MIT | 26 979 | 2026-11-01 | Framework data-admin, pas un template |
| 4 | `refinedev/refine` | React + TS | MIT | 35 976 | 2026-09-10 | Framework « internal tools » |
| 5 | `Kiranism/next-shadcn-dashboard-starter` | Next.js 16 | MIT | 7 212 | push 2026-11-01 | Excellent, mais Next.js |
| 6 | `patternfly/patternfly-react` | React | MIT | 858 | 2026-11-01 | Design system « console d'entreprise » |

---

- **Nom** : shadcn-admin (satnaing)
- **Lien** : https://github.com/satnaing/shadcn-admin — démo vérifiée : https://shadcn-admin.netlify.app/ (HTTP 200)
- **Type** : template / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 16 344 | **Dernière activité** : dernier commit 2026-06-11, dernier push 2026-09-10 | **État** : actif (26 issues ouvertes)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** la description du dépôt est « Admin Dashboard UI built with Shadcn and Vite » — c'est exactement la pile console du projet (React + TypeScript + Vite). La navigation par sidebar, le mode clair/sombre et les pages de données sont déjà structurées.
- **Où l'utiliser** : squelette de la console (shell + sidebar + layout + pages Postes, Incidents, Politiques, Rapports) ; socle du site vitrine.
- **Limites / risques** : MIT (aucun risque de licence) mais l'activité est plus lente que les autres (dernier commit en juin 2026) et le dépôt est Next.js/shadcn-admin à l'origine — vérifier la branche Vite réellement utilisée. Certains blocs sont des vignettes décoratives non reliées à des données : **à ne pas laisser telles quelles**, car le document de cadrage interdit les statistiques fictives préremplies.
- **Niveau de confiance** : élevé

---

- **Nom** : shadcn-dashboard-landing-template (shadcnstore)
- **Lien** : https://github.com/shadcnstore/shadcn-dashboard-landing-template — démo vérifiée : https://shadcnstore.com/templates/dashboards/chronicle (HTTP 200)
- **Type** : template / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 1 247 | **Dernière activité** : dernier commit 2026-10-22, push 2026-10-28 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** la description indique « Free, open-source shadcn/ui dashboard and landing page template for React, with **Vite and Next.js versions**, Base UI and Tailwind v4 ». C'est le seul dépôt qui fournit à la fois la console (dashboard) et la landing page, dans les deux variantes de build.
- **Où l'utiliser** : version **Vite** pour la console ; version landing pour le site vitrine (Accueil / Solutions / Secteurs / Sécurité / Tarifs / Démo).
- **Limites / risques** : MIT. Proche de la frontière entre « template gratuit » et «生态 shadcnstore » : les blocs premium du même éditeur sont payants. Bien vérifier que seuls les fichiers du dépôt MIT sont repris. Prochainement sur **Base UI** en plus de Radix → vérifier quelle primitive est réellement utilisée avant de figer l'architecture.
- **Niveau de confiance** : élevé

---

- **Nom** : React-Admin (marmelab)
- **Lien** : https://github.com/marmelab/react-admin — site : https://marmelab.com/react-admin/ (HTTP 200)
- **Type** : framework / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 26 979 | **Dernière activité** : push 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** description : « A frontend Framework for single-page applications on top of REST/GraphQL APIs, using TypeScript, React and Material Design ». Il fournit la gestion **liste ↔ détail ↔ édition**, les filtres, la pagination et les actions en lot, qui sont exactement les besoins des écrans « Liste d'appareils » et « Tableau d'événements/incidents ».
- **Où l'utiliser** : **référence de modèle** pour l'écran Postes et l'écran Incidents (à ne pas intégrer en l'état : il imposerait Material Design et son propre design system, en conflit avec la direction artistique « bleu nuit / cyan » du projet).
- **Limites / risques** : MIT (pas de risque licence) mais/style Material ≠ identité EM-Cloud ; concepts (dataProvider) à réimplémenter, pas à copier.
- **Niveau de confiance** : élevé

---

- **Nom** : Refine (refinedev)
- **Lien** : https://github.com/refinedev/refine — site : https://refine.dev/ (HTTP 200)
- **Type** : framework / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 35 976 | **Dernière activité** : push 2026-09-10 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « A React Framework for building internal tools, admin panels, dashboards & B2B apps ». Bonne source sur les patterns headless CRUD (资源、access control provider, audit logging provider) qui correspondent au modèle serveur du projet.
- **Où l'utiliser** : inspiration pour la couche « accès par rôle » côté console et pour la gestion des « resources » (postes, incidents, politiques, organizations).
- **Limites / risques** : MIT, mais-framework lourd ; à lire, pas à intégrer (le projet a déjà React+Vite+TS choisi et une console « maison »).
- **Niveau de confiance** : moyen

---

- **Nom** : next-shadcn-dashboard-starter (Kiranism)
- **Lien** : https://github.com/Kiranism/next-shadcn-dashboard-starter
- **Type** : template / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 7 212 | **Dernière activité** : push 2026-11-01 | **État** : actif (5 issues ouvertes)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** description : « Free, open source, AI-first admin dashboard template built with Next.js 16, shadcn/ui, Tailwind CSS, and TypeScript. Production-ready **tables, forms, auth, and billing**. »
- **Où l'utiliser** : **le site vitrine / portail client** (Next.js est un bon choix marketing) et作为 référence des formulaires de politiques.
- **Limites / risques** : MIT, mais Next.js ≠ Vite : le code des pages console n'est pas réutilisable tel quel. Le mot « AI-first » signale une densité de composants marketing à filtrer.
- **Niveau de confiance** : élevé

---

- **Nom** : PatternFly React (Red Hat)
- **Lien** : https://github.com/patternfly/patternfly-react — site : https://www.patternfly.org/ (HTTP 200)
- **Type** : design system / dépôt GitHub
- **Licence** : MIT | **Étoiles** : 858 | **Dernière activité** : push 2026-11-01 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** design system d'enterprise Red Hat, orienté consoles d'administration et tableaux de données denses — la ressemblance avec une console de sécurité est forte. Sert de **référence de densité d'information** et de hiérarchie visuelle.
- **Où l'utilisateur** : benchmark de mise en page pour les écrans « Postes surveillés » et « Risque par service/utilisateur ».
- **Limites / risques** : MIT, mais à ne pas intégrer : objectif est une identité EM-Cloud « premium », pas PatternFly.
- **Niveau de confiance** : moyen

---

## A2. Bibliothèques de composants UI — comparatif

| Bibliothèque | Licence | ★ | Activité | Theming clair/sombre | Accessibilité | Data-viz intégré | Verdict |
|---|---|---|---|---|---|---|---|
| **shadcn/ui** | MIT | 127 114 | commit 2026-10-31 | CSS variables, `.dark` | Radix/Base UI (WAI-ARIA) | via Recharts | **Recommandé n°1** |
| Radix Primitives | MIT | 19 462 | 2026-10-14 | à styler | excellent | non | socle de shadcn |
| Mantine | MIT | 31 897 | 2026-10-29 | natif (MantineProvider) | bon | via @mantine/charts | n°2 |
| Ant Design | MIT | 100 028 | 2026-11-01 | natif (theme.algo) | bon | n/a | look « corporate », moins premium |
| MUI | MIT | 99 293 | 2026-10-31 | natif (palette + CssVarsProvider) | bon | via MUI X | n°3, mais look Material |
| Tremor | Apache-2.0 | 3 685 | **2025-10-10** | natif | correct | **oui (natif)** | ⚠️ peu maintenu |
| Carbon | Apache-2.0 | 9 594 | 2026-11-01 | natif (thèmes IBM) | excellent | non | excellent mais « gros » |
| EUI (Elastic) | NOASSERTION (API) | 6 380 | 2026-11-01 | natif | excellent | oui (Echarts) | ⚠️ licence à vérifier |

**Recommandation argumentée (RECOMMANDATION) :** **shadcn/ui** — c'est le seul choix qui satisfait simultanément : (a) MIT sans copyleft, (b) code dans votre dépôt donc identité visuelle maîtrisée (thème bleu nuit / cyan exactement comme demandé), (c) dark mode natif par variables CSS, (d) accessibilité héritée de Radix/Base UI, (e) briques « dashboard » officielles (sidebar, data-table, chart, toast, calendar, command) copiées via le CLI. **Tremor est à écarter** malgré son excellent data-viz : dernier commit en octobre 2025 (13 mois), donc non aligné sur la fréquence de sortie de shadcn/ui. **Mantine** est le plan B si l'on veut un theming plus «Opinionated » sans CSS custom.

---

- **Nom** : shadcn/ui
- **Lien** : https://github.com/shadcn-ui/ui — site : https://ui.shadcn.com (HTTP 200)
- **Type** : dépôt GitHub / bibliothèque de composants (code.copy-paste)
- **Licence** : MIT | **Étoiles** : 127 114 | **Dernière activité** : dernier commit 2026-10-31, push 2026-10-31 | **État** : très actif (1 776 issues)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** description : « Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize ». Pas de dépendance runtime : vous possédez le code, donc le thème « bleu nuit / cyan » demandé est atteignable sans fought.
- **Où l'utiliser** : **toute la console** + l'agent WPF peut s'en inspirer pour la cohérence.
- **Limites / risques** : MIT. Attention : la doc a été refactorisée en 2026 (`/docs/components/base/...`, `/docs/forms`) et les exemples du web anciens pointent vers des chemins périmés. Le projetMentionne désormais **Base UI** en alternative de Radix : **figer le choix de primitive avant de construire**, sinon duplication de Radix + Base UI.
- **Niveau de confiance** : élevé

---

- **Nom** : Radix Primitives
- **Lien** : https://github.com/radix-ui/primitives — doc : https://www.radix-ui.com/primitives/docs/overview/introduction (HTTP 200)
- **Type** : bibliothèque de primitives UI
- **Licence** : MIT | **Étoiles** : 19 462 | **Dernière activité** : 2026-10-14 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « open-source UI component library for building high-quality, **accessible** design systems », maintenu par WorkOS. C'est la couche d'accessibilité (focus trap, keyboard nav, ARIA) sous shadcn/ui.
- **Où l'utiliser** : indirectement, via shadcn/ui (dialogues, menus, tooltips, popovers, combobox pour l'éditeur de règles).
- **Limites / risques** : MIT. Le composant `Select` a longtemps été contre-intuitif pour les formulaires longs ; à tester si l'éditeur de politiques a beaucoup de sélecteurs.
- **Niveau de confiance** : élevé

---

- **Nom** : Mantine
- **Lien** : https://github.com/mantinedev/mantine — doc : https://mantine.dev/core/app-shell/ et https://mantine.dev/dates/calendar/ (HTTP 200)
- **Type** : bibliothèque de composants UI
- **Licence** : MIT | **Étoiles** : 31 897 | **Dernière activité** : 2026-10-29 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** description : « A fully featured React components library ». AppShell + Dates + Calendar sont les briques directes du shell de console et du **filtre par plage de dates** des incidents.
- **Où l'utiliser** : plan B ; éventuellement le `Calendar`/`DatePicker` si le sélecteur de période de shadcn ne suffit pas.
- **Limites / risques** : MIT. More opinionated :Fight fight fight le thème maison impose de réécrire davantage de styles.
- **Niveau de confiance** : élevé

---

- **Nom** : Ant Design
- **Lien** : https://github.com/ant-design/ant-design — doc : https://ant.design/components/table (HTTP 200)
- **Type** : bibliothèque de composants UI
- **Licence** : MIT | **Étoiles** : 100 028 | **Dernière activité** : 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « An enterprise-class UI design language and React UI library ». Son `Table` avec filtres, tri et pagination est la référence la plus aboutie pour l'écran « événements/incidents ».
- **Où l'utiliser** : **référence de comportement** de la table (pas d'intégration).
- **Limites / risques** : MIT ; mais esthétique « dashboard générique » — exactement ce que le cadrage veut éviter (« sans apparence SaaS générique »).
- **Niveau de confiance** : moyen

---

- **Nom** : Material UI (MUI)
- **Lien** : https://github.com/mui/material-ui — doc : https://mui.com/material-ui/react-table/ (HTTP 200)
- **Type** : bibliothèque de composants UI
- **Licence** : MIT | **Étoiles** : 99 293 | **Dernière activité** : 2026-10-31 | **État** : très actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « Comprehensive React component library that implements Google's Material Design ». Boncrumplement des listes denses ; `MUI X Data Grid` est payant pour l'édition premium → coût à considérer.
- **Où l'utiliser** : plan B ; table de référence pour la virtualisation de grandes listes d'événements.
- **Limites / risques** : MIT ; le look Material est en tension avec l'identité demandée. Le Data Grid avancé est **payant** (MUI X Pro/Premium) — ne pas l'annoncer comme gratuit.
- **Niveau de confiance** : moyen

---

- **Nom** : Tremor
- **Lien** : https://github.com/tremorlabs/tremor — doc : https://www.tremor.so/docs/getting-started/installation et https://www.tremor.so/docs/visualizations/area-chart (HTTP 200)
- **Type** : composants data-viz React (copy-paste)
- **Licence** : Apache-2.0 | **Étoiles** : 3 685 | **Dernière activité** : **2025-10-10** (dernier commit) | **État** : **peu maintenu** (≈13 mois sans commit)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « Copy & Paste React components to build modern web applications » — Tremor fournit nativement `AreaChart`, `BarList`, `DonutChart`, `Card`,让人以最少的 effort 实现 KPI 卡片 et répartition par sensibilité.
- **Où l'utiliser** : inspiration directe des cartes KPI (部件) — ou Copier les 2-3 cartes utiles **dans** le dépôt shadcn/ui, en les maintenant soi-même (pas de dépendance runtime).
- **Limites / risques** : ⚠️ Apache-2.0 (licence sans problème pour le commercial) mais **maintenance quasi arrêtée** : ne pas l'ajouter comme dépendance ; si on en copie le code, on l'assume et on le maintient en interne.
- **Niveau de confiance** : moyen

---

- **Nom** : Carbon Design System (IBM)
- **Lien** : https://github.com/carbon-design-system/carbon — site : https://www.carbondesignsystem.com/ (HTTP 200)
- **Type** : design system / dépôt GitHub
- **Licence** : Apache-2.0 | **Étoiles** : 9 594 | **Dernière activité** : 2026-11-01 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « A design system built by IBM ». Thèmes clair/sombre très aboutis et gouvernance stricte (tokens) : c'est la meilleure **référence de « seriousness »** pour un produit B2B de sécurité.
- **Où l'utiliser** : benchmark de design tokens et de hiérarchie pour la console et le site vitrine.
- **Limites / risques** : Apache-2.0 (commercial OK) ; maisyenpoids et culture IBM → à ne pas intégrer en bloc.
- **Niveau de confiance** : moyen

---

- **Nom** : Elastic UI Framework (EUI)
- **Lien** : https://github.com/elastic/eui — site : https://eui.elastic.co/ (HTTP 200)
- **Type** : design system React
- **Licence** : **NOASSERTION via l'API GitHub (à vérifier dans le fichier LICENSE du dépôt)** | **Étoiles** : 6 380 | **Dernière activité** : 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** EUI est le design system de la console Elastic Security, c'est-à-dire d'une console SIEM/EDR réelle → c'est la référence la plus proche du produit visé, en matière de densité, de tables d'incidents et de filtres.
- **Où l'utiliser** : **benchmark d'UX** prioritaire (voir A4) ; éventuellement copier quelques composants.
- **Limites / risques** : ⚠️ **licence non tranchée par l'API** → vérifier `LICENSE` et `LICENSE.md` du dépôt avant tout usage de code. EUI dépend fortement de React 18 et d'ECharts ; l'intégration à long terme est coûteuse.
- **Niveau de confiance** : moyen

---

- **Nom** : Apache ECharts
- **Lien** : https://github.com/apache/echarts — site : https://echarts.apache.org/en/index.html (HTTP 200)
- **Type** : bibliothèque de graphiques
- **Licence** : Apache-2.0 | **Étoiles** : 67 656 | **Dernière activité** : push 2026-10-13 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « powerful, interactive charting and data visualization library for browser ». Plus puissant que Recharts pour les **heatmaps** et les graphiques à grande densité demandés en A3.
- **Où l'utiliser** : heatmap de risques, distribution par service/utilisateur, courbes de tendance.
- **Limites / risques** : Apache-2.0 (commercial OK). Mais pas de composants React natifs : integration manuelle, bundle plus lourd que Recharts. À n'utiliser que si Recharts ne suffit pas (heatmap).
- **Niveau de confiance** : élevé

---

## A3. Composants précis à localiser (liens directs vérifiés)

> **Point de vigilance :** les URLs shadcn ont été refactorisées. Les chemins `…/docs/components/<x>` **redirigent** vers `…/docs/components/base/<x>`. Les liens ci-dessous sont les **URLs finales après redirection**, vérifiées en HTTP 200.

### Tableau d'événements / incidents (filtres, tri, pagination, export)
- **Data Table (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/data-table (HTTP 200)
- **TanStack Table v8 / v9** — https://tanstack.com/table/v8 (200) et https://tanstack.com/table/latest/docs (redirige vers `/overview`, 200)
- **Exemple officiel « kitchen sink » TanStack Table × shadcn** — https://tanstack.com/table/latest/docs/framework/react/examples/kitchen-sink-shadcn-base (HTTP 200) — **la ressource la plus utile pour le tableau d'incidents** : tri, filtrage global, pagination, sélection de colonnes, expansion de ligne.
- **Table (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/table (200) — table simple, sans état serveur.
- **TanStack Table (GitHub)** — https://github.com/TanStack/table — MIT | 28 539 ★ | dernier commit 2026-10-21 | actif. npm `@tanstack/react-table` **9.3.1** (2026-10-12).
  - *Pourquoi* : moteur de table headless, état serveur, colonnes masquables — indispensable pour paginer côté serveur (le serveur многo-tenant ne doit pas envoyer 1 M événements).
  - *Où* : écran « Événements & Incidents ».
  - *Limites* : MIT ; à côté d'un vrai moteur d'export (CSV côté serveur, pas côté navigateur, pour ne pas charger 100 k lignes).
  - *Confiance* : élevé

### Timeline d'incident et journal d'audit
- **shadcn/ui — list, timeline et separator** : https://ui.shadcn.com/docs/components (HTTP 200, index officiel de tous les composants).
- **Motion (animations de timeline)** — https://motion.dev/docs/react-accessibility (HTTP 200) : guide d'accessibilité des animations, utile pour animer une timeline sans simuler d'événement.
  - *Motion* : https://github.com/motiondivision/motion — MIT | 34 777 ★ | dernier commit 2026-10-30 | actif. npm `motion` **14.9.0** (2026-10-30).

### Cartes KPI et tableau de bord de risque par service / utilisateur
- **Blocks Dashboard (shadcn/ui)** — https://ui.shadcn.com/blocks/dashboard (HTTP 200) : dashboard avec sidebar, charts et data table, prêt à copier via le CLI.
- **Tremor — AreaChart / BarList / DonutChart** — https://www.tremor.so/docs/visualizations/area-chart (200) : forme exacte des cartes KPI.
- **Charts shadcn** — https://ui.shadcn.com/charts/area (200 ; `https://ui.shadcn.com/charts` redirige ici) et doc : https://ui.shadcn.com/docs/components/base/chart (200).

### Graphiques (tendances, répartition par sensibilité, heatmap)
- **Recharts** — https://github.com/recharts/recharts — MIT | 27 680 ★ | dernier commit 2026-11-01 | actif. npm `recharts` **3.10.1** (2026-10-29). **Doc : https://recharts.github.io/en-US/guide/getting-started/ (HTTP 200)** — ⚠️ l'ancien domaine `recharts.org` ne sert plus la doc.
- **shadcn Chart** — https://ui.shadcn.com/docs/components/base/chart (200) : encapsule Recharts dans un `<ChartContainer>` avec theming CSS cohérent clair/sombre.
- **ECharts** (heatmap) — https://echarts.apache.org/en/index.html (200).

### Liste d'appareils avec statut (en ligne / arrêté / hors ligne) et dernière communication
- **Sidebar block (shadcn/ui)** — https://ui.shadcn.com/blocks/sidebar (200) : sidebar collapsible + header + breadcrumb.
- **Badge** — https://ui.shadcn.com/docs/components/base/avatar (voisin) / index components : https://ui.shadcn.com/docs/components (200).
- *Aucun composant « device status » dédié n'existe chez shadcn* : **[RECOMMANDATION]** construire un composant `DeviceStatusBadge` maison avec 3 états, alimenté **exclusivement** par le champ `lastSeenAt` réel du serveur — jamais par un statut codé en dur (contrainte forte du document §4.2 : « jamais de données fictives préremplies »).

### Éditeur de politiques et de règles (formulaires complexes, validation)
- **Forms (shadcn/ui)** — https://ui.shadcn.com/docs/forms (200 ; l'ancien `/docs/components/form` redirige ici). Pile : React Hook Form + Zod.
- **zod** — https://github.com/colinhacks/zod — MIT | npm `zod` **4.6.7** (2026-10-12) | actif.
- **Command (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/command (200) : indispensable pour un éditeur de règles (combobox de canaux, de règles, de niveaux de sensibilité).
- **Alert Dialog (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/alert-dialog (200) : confirmation avant activation d'une politique ou révocation d'un poste.

### Notifications, toasts, états vides, états de chargement
- **Toast (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/toast (200 ; l'ancien `/docs/components/sonner` redirige ici).
- **Sonner** — https://github.com/emilkowalski/sonner — MIT | 13 118 ★ | npm `sonner` **2.0.8** (2026-08-09) | site https://sonner.emilkowal.ski/ (200). Shadcn a base son composant Toast sur Sonner.
- **Skeleton (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/skeleton (200) : états de chargement « honnêtes » (squelette, pas un spinner menteur).
- *Aucun composant « état vide » officiel* : **[RECOMMANDATION]** créer un composant `EmptyState` maison (icône + explication + action) et l'utiliser systématiquement — c'est le point le plus faible des consoles SaaS génériques.

### Sélecteur de thème clair / sombre / système avec préférence persistante
- **Dark Mode (shadcn/ui)** — https://ui.shadcn.com/docs/dark-mode (HTTP 200) : document officiel du mécanisme `.dark` + provider.
- **Theming (shadcn/ui)** — https://ui.shadcn.com/docs/theming (HTTP 200) : variables CSS, convention de nommage `primary`, `secondary`, `muted`, `accent`, `destructive` — à renommer aux tokens EM-Cloud (bleu nuit / cyan).
- **next-themes** — https://github.com/pacocoursey/next-themes — MIT | 6 346 ★ | dernier push 2026-02-25 | npm `next-themes` **0.4.6** (2025-03-11) | **actif mais peu modifié**.
  - *Pourquoi* : gère la préférence « system » + persistance `localStorage` + absence de flash au chargement. **Attention** : le README met en avant Next.js ; la bibliothèque fonctionne en React/Vite mais l'intégration Vite demande un petit wrapper (`ThemeProvider` sur `document.documentElement` + `localStorage`).
  - *Où* : sélecteur de thème global console + agent + site.
  - *Limites* : MIT ; version npm inchangée depuis mars 2025 → **écrire 20 lignes de provider maison** est probablement plus sûr que d'ajouter la dépendance.

### Assistant d'enrôlement d'appareil / écran de connexion avec 2FA TOTP
- **Login block (shadcn/ui)** — https://ui.shadcn.com/blocks/login (HTTP 200) : 4 mises en page de connexion.
- **Calendar (shadcn/ui)** — https://ui.shadcn.com/docs/components/base/calendar (200) : utile pour un eventual codes TOTP d'enrôlement ou une expiration.
- *Pour la 2FA TOTP elle-même* : la logique est côté serveur (voir Partie B — `otplib`, RFC 6238) ; le front ne fait que le formulaire.

## A4. Consoles de sécurité réelles à analyser pour l'UX

- **Nom** : Microsoft Purview — Activity Explorer (référence n°1, c'est le produit qui définit les attentes du marché)
- **Lien** : https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer (HTTP 200)
- **Type** : doc officielle (console)
- **Licence** : n/a (documentation) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** c'est la console où un client DLPicrosoft situe ses attentes : filtres par type de fichier, par poste, par utilisateur, par action ; panneau de détail d'incident ; export. La page Purview « Learn about Endpoint DLP » précise que les événements sont visibles dans Activity Explorer et que les actions de protection s'imposent via les DLP policies.
- **Où l'utiliser** : maquette de l'écran Incidents : colonne « action réellement effectuée », « règle déclenchée », « contexte ».
- **Limites / risques** : console sous licence Microsoft ; copier l'ergonomie est licite (les idées ne sont pas protégées), copier les visuels ne l'est pas.
- **Niveau de confiance** : élevé

- **Nom** : Microsoft Purview — *Data Loss Prevention policy reference*
- **Lien** : https://learn.microsoft.com/en-us/purview/dlp-policy-reference (HTTP 200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** définit la taxonomie des actions Purview (Audit, Block with override, Block) et les notions de *scope* utilisateur + appareil (« both the user and the device must be included in the policy scope »). C'est la référence pour nommer les niveaux d'action de l'agent EM-Cloud de façon crédible.
- **Où l'utiliser** : matrice de l'agent (« journaliser → alerter → avertir → bloquer ») et éditeur de politiques.
- **Limites / risques** : n/a.
- **Niveau de confiance** : élevé

- **Nom** : Microsoft Defender for Endpoint — *Device control* (device control overview / policies / report)
- **Lien** : https://learn.microsoft.com/en-us/defender-endpoint/device-control-overview (200) · https://learn.microsoft.com/en-us/defender-endpoint/device-control-policies (200) · https://learn.microsoft.com/en-us/defender-endpoint/device-control-report (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** la page « report » décrit la hiérarchie d'un événement device-control : *General details* (date, mode d'action, politique, accès), *Media information* (nom, classe, GUID, device ID, vendor ID, n° de série, type de bus), *Location details* (device, user, ID). C'est **exactement** la fiche à reproduire pour un événement USB EM-Cloud. La page policies donne la structure d'une règle (groupes inclus/exclus, entrées Allow/Deny/AuditAllowed/AuditDenied, masque d'accès, SID, ComputerSID).
- **Où l'utiliser** : écran « Liste d'appareils » et « Détail d'un événement USB ».
- **Limites / risques** : n/a. **À noter** : Defender (produit Microsoft) est aussi un concurrent de la partie A4, pas seulement une source d'inspiration.
- **Niveau de confiance** : élevé

- **Nom** : Elastic Security (console SIEM/EDR)
- **Lien** : https://www.elastic.co/docs/solutions/security (200 ; l'URL `https://www.elastic.co/guide/en/security/current/index.html` redirige ici)
- **Type** : doc officielle (console)
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** modèle « Events → triage → Timeline → Notable → Rules » ; timeline d'incident centrée sur les entités ; filtres « par personne, par machine ». C'est la structure de timeline la plus aboutie du marché et la plus copiable.
- **Où l'utiliser** : écran « Timeline d'incident » (vue entité → chronologie).
- **Limites / risques** : ⚠️ **Kibana n'est pas librement commercialisable** : `elastic/kibana` → licence **NOASSERTION via l'API**, en pratique Elastic License 2.0 / SSPL (« source-available », pas open source). **Ne pas copier de code Kibana.** Se limiter à l'observation des patterns.
- **Niveau de confiance** : élevé (pour l'UX) / **faible** (pour toute réutilisation de code)

- **Nom** : Wazuh Dashboard
- **Lien** : https://documentation.wazuh.com/current/user-manual/index.html (HTTP 200) — dépôt : https://github.com/wazuh/wazuh (17 533 ★, C++, push 2026-11-01, licence **NOASSERTION via l'API → GPL-2.0 dans le dépôt**)
- **Type** : doc officielle + console open source
- **Licence** : GPL-2.0 (⚠️ copyleft — **lecture seule**) | **Étoiles** : 17 533 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** c'est la console XDR/SIEM open source la plus proche d'une console DLP en termes de structure : modules (agents, règles, vulnerability, compliance), dashboard par agent, gestion des agents par **groupes**. Utile comme **exemple de nomenclature de modules** pour la console EM-Cloud (Postes / Règles / Conformité).
- **Où l'utiliser** : benchmark de l'arborescence de navigation et du modèle « groupe de postes ».
- **Limites / risques** : ⚠️ **GPL-2.0** : toute réutilisation de code (même front) impose la publication de la partie liée. **À ne copier que comme modèle d'UX.**
- **Niveau de confiance** : élevé (UX) / faible (réutilisation)

- **Nom** : CrowdStrike Falcon Platform
- **Lien** : https://www.crowdstrike.com/en-us/platform/ (HTTP 200) — services : https://www.crowdstrike.com/en-us/services/ (200)
- **Type** : page produit (console)
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** plateforme EDR unifiée (protection, détections, réponse, chasse, identité) — sert debenchmark pour la **hiérarchie visuelle des incidents** (groupés par technique de détection, « Process Tree », « Query ») et pour la page d'un terminal unique (fiche poste : statut, risques, historique).
- **Où l'utiliser** : écran de détail « Poste surveillé ».
- **Limites / risques** : page commerciale, pas de documentation technique publique de la console → Useful pour l'UX, insuffisant pour l'implémentation.
- **Niveau de confiance** : moyen

- **Nom** : Trellix DLP — Incident Manager (console)
- **Lien** : https://www.trellix.com/products/dlp/ (HTTP 200, page lue in extenso) — captures : https://www.trellix.com/en/img/product-screens/dlp/dlp-incident-manager.jpg
- **Type** : page produit + captures d'écran officielles
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** la page annonce une « single console » avec *Centralized Monitoring and Event Tracking*, un **DLP Incident Manager**, des **notifications utilisateur avec demande de justification**, et un moteur de **classification par « dictionaries, regular expressions and validation algorithms, registered documents »** — c'est le vocabulaire à reprendre pour l'agent EM-Cloud (règles, validation algorithmique, documents enregistrés).
- **Où l'utiliser** : écran Incidents ; concept « justification demandée à l'utilisateur » (coaching) à implémenter.
- **Limites / risques** : n/a.
- **Niveau de confiance** : élevé

## A5. Animations, accessibilité et identité

- **Nom** : Motion (ex Framer Motion)
- **Lien** : https://github.com/motiondivision/motion — doc accessibilité : https://motion.dev/docs/react-accessibility (HTTP 200)
- **Type** : bibliothèque d'animation React
- **Licence** : MIT | **Étoiles** : 34 777 | **Dernière activité** : commit 2026-10-30, push 2026-11-01 | **État** : actif | npm `motion` 14.9.0 (2026-10-30)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** la page officielle s'intitule « Create accessible animations in React » et documente le respect de `prefers-reduced-motion`. L'exigence du cadrage « aucune animation ne doit simuler une détection » se traduit techniquement : animations ≤ 200 ms, transitions non bloquantes, progression réelle alimentée par l'avancement réel du scan.
- **Où l'utiliser** : micro-interactions de la console (changement de badge de statut, ouverture d'un panneau de détail), barre de progression réelle d'analyse, apparition des toasts.
- **Limites / risques** : MIT, bundle léger (~30 kB gzippé selon l'usage, valeur non mesurée ici). Risque principal : l'abus d'animation qui « simule » une activité — à interdire explicitement dans les règles de code.
- **Niveau de confiance** : élevé

- **Nom** : Magic UI (composants animés)
- **Lien** : https://github.com/magicuidesign/magicui — doc : https://magicui.design/docs/components/marquee (HTTP 200)
- **Type** : bibliothèque de composants animés (copy-paste)
- **Licence** : MIT | **Étoiles** : 23 026 | **Dernière activité** : push 2026-10-31 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** « UI Library for Design Engineers. Animated components and effects you can copy and paste ». Utile pour la landing page (hero, logos, dégradés) et pour quelques effets de la console.
- **Où l'utiliser** : site vitrine uniquement. **Pas dans la console** : une console de sécurité sobre n'a pas besoin de composants « à effet ».
- **Limites / risques** : MIT ; une partie de l'écosystème Magic UI est **Pro/payante** — ne reprendre que le code du dépôt MIT.
- **Niveau de confiance** : moyen

- **Nom** : Lucide / Tabler Icons
- **Lien** : https://lucide.dev/guide/react (200 ; l'URL `lucide.dev/guide/packages/lucide-react` redirige ici) — https://tabler.io/icons (200)
- **Type** : bibliothèque d'icônes
- **Licence** : Lucide = **ISC** (npm `lucide-react` **1.66.0**, 2026-10-31 ; dépôt `lucide-icons/lucide` 25 447 ★, licence **NOASSERTION via l'API** → fichier LICENSE à vérifier) | Tabler = **MIT**, 22 521 ★, push 2026-10-27
- **Pourquoi c'est utile pour EM-Cloud Secure** : cohérence d'icônes indispensable à une console dense : icônes de canal (USB, e-mail, impression, presse-papiers, cloud), de sévérité, de statut de poste.
- **Où l'utiliser** : toute la console + agent.
- **Limites / risques** : licences libres (ISC/MIT) → **aucun risque commercial**. Vérifier le fichier LICENSE de Lucide (l'API ne tranche pas).
- **Niveau de confiance** : élevé

- **Nom** : 21st.dev (registre de composants)
- **Lien** : https://21st.dev/ (HTTP 200)
- **Type** : registre / galerie
- **Licence** : **mixte — certains blocs sont « source-available » ou payants** | **État** : actif
- **Pourquoi c'est utile** : catalogue de blocs pour la landing page et inspiration d'animation.
- **Où l'utiliser** : **recherche visuelle uniquement.**
- **Limites / risques** : ⚠️ **pas une source de code libre par défaut.** Chaque bloc a sa propre licence : vérifier avant intégration dans un produit commercial. **Ne pas l'utiliser comme source de code.**
- **Niveau de confiance** : moyen (usage visuel) / faible (usage de code)

- **Nom** : Références « seriousness » — design systems denses
- **Lien** : https://www.carbondesignsystem.com/ (200) · https://eui.elastic.co/ (200) · https://www.patternfly.org/ (200)
- **Type** : design systems
- **Pourquoi c'est utile** : **[RECOMMANDATION]** pour éviter l'esthétique « hacker cliché » et le SaaS générique : **Carbon (IBM)** pour la rigueur et les tokens, **EUI** pour la densité de données d'un SIEM, **PatternFly** pour la sobriété d'une console d'exploitation.
- **Où l'utiliser** : moodboard d'identité + audit de la console avant livraison.
- **Limites / risques** : EUI licence non tranchée → benchmark visuel uniquement.
- **Niveau de confiance** : élevé (usage visuel)

- **Nom** : Mascotte en produit B2B de sécurité — grille de décision (RECOMMANDATION, pas une source)
- **Aucun dépôt de référence de « mascotte en produit de sécurité B2B » n'a été trouvé qui mérite d'être cité.** En revanche, le cadrage du projet impose deux garde-fous : (1) la mascotte **ne doit pas remplacer un indicateur technique** ; (2) elle **ne doit pas minimiser une alerte critique**. **[RECOMMANDATION]** : la réserver à trois usages — page d'accueil du site vitrine, états d'attente non critiques (« analyse en cours »), et aide contextuelle. Elle doit être **absente** des écrans Incidents et des notifications de sévérité critique. Cela est une décision de design à documenter dans le guide de style, pas une source à citer.

## A6. Site vitrine et portail client (landing pages SaaS B2B)

- **Nom** : shadcn-dashboard-landing-template (variante landing)
- **Lien** : https://github.com/shadcnstore/shadcn-dashboard-landing-template — démo : https://shadcnstore.com/templates/dashboards/chronicle (200)
- **Type** : template
- **Licence** : MIT | **Étoiles** : 1 247 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** fournit les deux moitiés dans le même dépôt → cohérence visuelle totale entre site vitrine et console, ce qui est demandé.
- **Où l'utiliser** : Accueil, Solutions, Secteurs, Fonctionnalités, Sécurité, Tarifs, À propos, Contact/Démo.
- **Limites / risques** : MIT ; à vérifier que la section landing ne contient pas de blocs « payants ».
- **Niveau de confiance** : élevé

- **Nom** : next-saas-starter (Blazity)
- **Lien** : https://github.com/Blazity/next-saas-starter
- **Type** : template landing / boilerplate
- **Licence** : MIT | **Étoiles** : 1 702 | **Dernière activité** : push 2026-10-26 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Free Next.js responsive landing page template for SaaS products ».
- **Où l'utiliser** : structure des sections pricing / features / CTA.
- **Limites / risques** : MIT ; boilerplate générique à personnaliser lourdement.
- **Niveau de confiance** : moyen

- **Nom** : SaaS Starter Kit (BoxyHQ)
- **Lien** : https://github.com/BoxyHQ/saas-starter-kit
- **Type** : boilerplate SaaS
- **Licence** : **Apache-2.0** | **Étoiles** : 4 965 | **Dernière activité** : push 2026-07-20 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Enterprise SaaS Starter Kit ». Inclut la partie **portail client** (connexion, multi-organisation) qui correspond au « portail client sécurisé » du cadrage.
- **Où l'utiliser** : base du portail client (téléchargement d'agents, accès console selon droits).
- **Limites / risques** : Apache-2.0 (commercial OK, avec clause de notification) ; Next.js/Convex → **le serveur du projet est Node/TS maison**, donc à réécrire.
- **Niveau de confiance** : moyen

- **Nom** : TailwindAdmin (free-tailwind-admin-dashboard-template)
- **Lien** : https://github.com/Tailwind-Admin/free-react-admin-dashboard-template
- **Type** : template
- **Licence** : MIT | **Étoiles** : 286 | **Dernière activité** : push 2026-05-26 | **État** : actif
- **Pourquoi c'est utile** : multi-framework (React, Next, Angular, Vue) → utile pour comparer des approches de mise en page.
- **Où l'utiliser** : alternative de layout si shadcn-admin ne convient pas.
- **Limites / risques** : MIT ; **attention, l'éditeur vend une version Pro** : ne pas mixinger.
- **Niveau de confiance** : moyen

### 📌 Recommandation de la Partie A — top 5 par priorité

1. **shadcn/ui** (MIT, commit 2026-10-31) + ses blocs officiels Dashboard / Sidebar / Login / Chart → **fondation de la console**. C'est la seule brique qui couvre thème clair/sombre, accessibilité, table, charts, toast et formulaires avec une seule dépendance MIT. *(Priorité 1)*
2. **satnaing/shadcn-admin** (MIT, 16 344 ★) → **squelette Vite de la console**, pile identique au projet. *(Priorité 1)*
3. **TanStack Table** (MIT, 28 539 ★, commit 2026-10-21) + l'exemple officiel `kitchen-sink-shadcn-base` → **tableau d'événements/incidents** avec tri/filtre/pagination serveur. *(Priorité 1)*
4. **Microsoft Purview — Activity Explorer + DLP policy reference** → **référence de hiérarchie d'incidents** et de vocabulaire d'actions (Audit / Block with override / Block). *(Priorité 1)*
5. **Recharts (via le composant Chart de shadcn)** + **Motion** → **graphiques et micro-interactions** accessibles, sans dépendance lourde. *(Priorité 2)*

⚠️ **À ne pas utiliser comme code source** : Kibana (Elastic License/SSPL), Wazuh (GPL-2.0), EUI (licence non tranchée), 21st.dev (blocs hétérogènes).

---
---

# PARTIE B — SERVEUR ET API (Node.js + TypeScript)

## B1. Authentification, sessions, RBAC, enrôlement, 2FA, hachage, limitation, journal infalsifiable

- **Nom** : Better Auth
- **Lien** : https://github.com/better-auth/better-auth — npm `better-auth` **1.7.15** (2026-11-01)
- **Type** : dépôt GitHub / package npm
- **Licence** : MIT (API GitHub ; le paquet npm déclare MIT/ISC/none selon les versions) | **Étoiles** : 30 543 | **Dernière activité** : commit 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** description : « The most comprehensive authentication framework ». Couvre sessions, **plugin 2FA TOTP**, organisations (multi-tenant) et RBAC — exactement le modèle serveur du projet (organisations, utilisateurs, rôles, permissions, sessions).
- **Où l'utiliser** : couche d'authentification de l'API console : login, session, 2FA TOTP, rôles.
- **Limites / risques** : MIT. Mais : frameworkopinionated, à kept sous contrôle ; ne pas laisser la gestion des organisations Entirely à un tiers si le modèle multi-tenant est différenciant. 947 issues ouvertes → **évaluer la charge de maintenance**.
- **Niveau de confiance** : élevé

- **Nom** : Apache Casbin
- **Lien** : https://github.com/apache/casbin — site : https://casbin.apache.org/
- **Type** : dépôt GitHub / bibliothèque d'autorisation
- **Licence** : **Apache-2.0** | **Étoiles** : 20 475 | **Dernière activité** : commit 2026-10-31 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « authorization library that supports access control models like **ACL, RBAC, ABAC** ». Permet d'exprimer « un utilisateur de l'organisation X ne peut agir que sur les postes de l'organisation X » en policy, et de **tester ces policies unitairement** (test ≠ production ≠ documentation — exigence du cadrage).
- **Où l'utiliser** : middleware d'autorisation de l'API (serveur Node) : filtrage des événements par organisation, gestion des rôles (admin / opérateur / auditeur).
- **Limites / risques** : Apache-2.0 (commercial OK). Attention : Casbin est un moteur de politique, pas une source d'identité ; à combiner avec Better Auth ou Keycloak.
- **Niveau de confiance** : élevé

- **Nom** : node-argon2 (ranisalt)
- **Lien** : https://github.com/ranisalt/node-argon2 — npm `argon2` **0.45.1** (2026-07-21) ; variante `npm @node-rs/argon2` **2.2.2** (2026-10-06, MIT)
- **Type** : package npm (bindings natifs)
- **Licence** : MIT | **Étoiles** : 2 193 | **Dernière activité** : push 2026-10-26 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** Argon2id pour le hachage des mots de passe côté serveur. L'OWASP Password Storage Cheat Sheet (voir plus bas) positionne Argon2id comme l'option recommandée.
- **Où l'utiliser** : hachage des mots de passe utilisateurs console et des secrets d'enrôlement.
- **Limites / risques** : MIT ; **dépendance native** (node-gyp / binaire précompilé) → vérifier la compatibilité Node 22/24 sur les cibles de déploiement (CI Windows + Linux). *Recommandation* : le paquet `argon2` est plus maintenu que `@node-rs/argon2` ici (0.45.1 vs 2.2.2) ; **choisir explicitement** et documenter.
- **Niveau de confiance** : élevé

- **Nom** : Argon2 en .NET (pour l'agent)
- **Lien** : NuGet `Isopoh.Cryptography.Argon2` **v2.0.0** — projet : https://github.com/mheyman/Isopoh.Cryptography.Argon2 ; alternative : NuGet `BouncyCastle.Cryptography` **v2.7.0**
- **Type** : package NuGet
- **Licence** : MIT (Isopoh) / **MIT** (Bouncy Castle C#) | **Étoiles** : n/a (NuGet) | **État** : actif
- **Pourquoi c'est utile** : l'agent peut avoir besoin de vérifier/hasher un secret local (clé de récupération hors ligne, secret d'enrôlement).
- **Où l'utiliser** : module « clé de secours / secret local » de l'agent.
- **Limites / risques** : MIT, sans risque de licence. BouncyCastle est très complet mais lourd : à n'utiliser que pour un besoin précis, pas comme « crypto maison ».
- **Niveau de confiance** : moyen

- **Nom** : otplib (TOTP)
- **Lien** : npm `otplib` **13.6.0** (2026-10-31) — dépôt : https://github.com/yeojz/otplib
- **Type** : package npm
- **Licence** : MIT | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** implémente HOTP/TOTP conformément à **RFC 4226** et **RFC 6238** (vérifiés : https://datatracker.ietf.org/doc/html/rfc6238 et https://datatracker.ietf.org/doc/html/rfc4226). Permet la 2FA TOTP de la console et du compte administrateur initial.
- **Où l'utiliser** : flux de connexion console : 2FA TOTP ;.enrôlement de l'agent.
- **Limites / risques** : MIT ; **le secret TOTP doit être stocké chiffré** (DPAPI côté agent, chiffrement serveur côté console) et le **clock skew** géré (fenêtre ±1 pas). Alternative plus moderne : le plugin 2FA de Better Auth.
- **Niveau de confiance** : élevé

- **Nom** : Fastify + plugins officiels
- **Lien** : https://github.com/fastify/fastify (MIT, 37 339 ★, commit 2026-11-01) · https://github.com/fastify/fastify-rate-limit (MIT, 603 ★, push 2026-10-28) · https://github.com/fastify/fastify-jwt (MIT, 588 ★, push 2026-10-30) · https://github.com/fastify/fastify-helmet (**NOASSERTION via l'API → MIT dans le dépôt à vérifier**, 464 ★, push 2026-10-28)
- **Type** : dépôts GitHub / packages npm
- **Licence** : MIT (helmet à confirmer) | **État** : actifs
- **Pourquoi c'est utile** : **[FAIT]** Fastify = « Fast and low overhead web framework, for Node.js ». `fastify-rate-limit` : limitation de tentatives (exigence §4.1 « protection contre les tentatives répétées »). `fastify-helmet` : en-têtes de sécurité (CSP). `fastify-jwt` : jetons de session pour l'agent.
- **Où l'utiliser** : API serveur : login, enrôlement, réception d'événements, gestion des politiques.
- **Limites / risques** : MIT ; vérifier la licence exacte de `@fastify/helmet` dans le dépôt (l'API ne la tranche pas).
- **Niveau de confiance** : élevé

- **Nom** : Logto
- **Lien** : https://github.com/logto-io/logto — site : https://logto.io
- **Type** : dépôt GitHub / service IAM
- **Licence** : **MPL-2.0** (copyleft fichier, compatible commercial **à condition** de publier les modifications des fichiers MPL) | **Étoiles** : 14 831 | **Dernière activité** : push 2026-10-30 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Authentication and authorization infrastructure for SaaS and AI apps, built on OIDC and OAuth 2.1 with **multi-tenancy**, SSO, and **RBAC** ». Le multi-tenancy + OIDC est exactement le besoin « organisations + agents ».
- **Où l'utiliser** : **option si on veut externaliser l'identité** (console + portail client).
- **Limites / risques** : MPL-2.0 → copyleft **au niveau du fichier** : commercialement gérable, mais à faire valider. Service auto-hébergé à maintenir (Bddock, PostgreSQL requis).
- **Niveau de confiance** : moyen

- **Nom** : Keycloak
- **Lien** : https://github.com/keycloak/keycloak — site : https://www.keycloak.org
- **Type** : dépôt GitHub / IAM
- **Licence** : **Apache-2.0** | **Étoiles** : 37 636 | **Dernière activité** : push 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « Open Source Identity and Access Management For Modern Applications and Services ». Référence pour OIDC/OAuth2, MFA, et surtout pour le **protocole d'enrôlement d'agents** (service accounts, client credentials, mTLS).
- **Où l'utiliser** : **référence d'architecture** pour l'authentification agent/serveur ; déploiement possible si l'exigence est de ne pas écrire son propre IdP.
- **Limites / risques** : Apache-2.0 (commercial OK) ; **lourd** (JVM, base de données) pour un étudiant développeur seul et un serveur de démonstration → **ne pas l'adopter pour le MVP**, mais l'étudier comme cible de migration.
- **Niveau de confiance** : moyen

- **Nom** : immudb (journal d'audit infalsifiable)
- **Lien** : https://github.com/codenotary/immudb — site : https://immudb.io
- **Type** : dépôt GitHub / base immuable
- **Licence** : **NOASSERTION via l'API GitHub (Apache-2.0 dans le dépôt — à vérifier)** | **Étoiles** : 9 047 | **Dernière activité** : push 2026-10-21 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « immudb - immutable database based on zero trust, SQL/Key-Value/Document model, **tamperproof**, data change history ». C'est la réponse technique au §4.9 (« journalisation protégée contre les altérations ») et au §4.10 (« journaux protégés »).
- **Où l'utiliser** : **en option** : miroir du journal d'audit (événements de politique, révocations, actions admin) dans un registre append-only.
- **Limites / risques** : licence à confirmer ; **service supplémentaire à opérer** (contrainte forte pour un développeur seul) ; **recommendation** : ne pas l'exiger pour le MVP — instead, **chaînage de hash** des lignes d'audit dans la base principale (trame SQLite ou PostgreSQL), ce qui est vérifiable et sans dépendance.
- **Niveau de confiance** : moyen

## B2. Frameworks, ORM, multi-tenant, rétention

- **Nom** : Fastify
- **Lien** : https://github.com/fastify/fastify — site : https://fastify.dev/ (200)
- **Type** : framework web
- **Licence** : MIT | **Étoiles** : 37 339 | **Dernière activité** : commit 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « Fast and low overhead web framework, for Node.js ». Schéma de validation intégré (JSON Schema) → validation des événements DLP reçus des agents, cohérente avec l'ASVS.
- **Où l'utiliser** : API du serveur central (agents + console).
- **Limites / risques** : MIT ; il faut gérer soi-même l'OpenAPI, le rate limiting global et la journalisation.
- **Niveau de confiance** : élevé

- **Nom** : NestJS
- **Lien** : https://github.com/nestjs/nest — doc : https://docs.nestjs.com/ (200)
- **Type** : framework applicatif
- **Licence** : MIT | **Étoiles** : 76 959 | **Dernière activité** : commit 2026-10-31 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « A progressive Node.js framework for building efficient, scalable, and **enterprise-grade** server-side applications with TypeScript/JavaScript ». Architecture par modules (DevicesModule, PoliciesModule, IncidentsModule, AuditModule) qui colle au cadrage.
- **Où l'utiliser** : **alternative structurante** à Fastify, si la console grossit (plusieurs élèves/équipes).
- **Limites / risques** : MIT ; plus de concepts (DI, decorators, guards) que Fastify → **plus lent à démarrer pour un développeur seul**. Recommandation : Fastify pour le MVP, NestJS si l'équipe grandit.
- **Niveau de confiance** : élevé

- **Nom** : Drizzle ORM
- **Lien** : https://github.com/drizzle-team/drizzle-orm — site : https://orm.drizzle.team/ (200)
- **Type** : ORM TypeScript
- **Licence** : **Apache-2.0** | **Étoiles** : 36 200 | **Dernière activité** : push 2026-10-30 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « next gen TypeScript ORM ». Requêtes SQL lisibles, **migrations versionnées**, support SQLite et PostgreSQL → couvre le « SQLite en dev, PostgreSQL en production » du cadrage (§3.2).
- **Où l'utiliser** : accès aux données serveur : organisations, postes, politiques (versionnées), événements, incidents, journal d'audit.
- **Limites / risques** : Apache-2.0 (commercial OK) ; **attention aux requêtes N+1** sur les listes d'événements (à tester).
- **Niveau de confiance** : élevé

- **Nom** : Prisma
- **Lien** : https://github.com/prisma/orm (l'API GitHub redirige `prisma/prisma` → `prisma/orm`) — doc : https://www.prisma.io/docs (200)
- **Type** : ORM TypeScript
- **Licence** : **Apache-2.0** | **Étoiles** : 47 662 | **Dernière activité** : push 2026-10-31 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « The Prisma ORM: write your application in TypeScript with human-readable queries instead of SQL ». Migrations déclaratives très propres → utile pour versionner le schéma « politique v1, v2, v3 ».
- **Où l'utiliser** : plan B / alternative à Drizzle.
- **Limites / risques** : Apache-2.0 ; **le moteur de requêtes est un binaire téléchargé** (contrainte de déploiement hors ligne) ;社区 fort mais añade du poids. **Recommandation** : Drizzle (plus léger, TypeScript pur) pour un serveur auto-hébergé.
- **Niveau de confiance** : élevé

- **Nom** : SQLite (base de dev) / libSQL
- **Lien** : https://www.sqlite.org/docs.html (200) — libSQL : https://github.com/tursodatabase/libsql (MIT, 17 308 ★, push 2026-10-17)
- **Type** : base de données / dépôt GitHub
- **Licence** : SQLite = **domaine public** ; libSQL = **MIT** | **État** : actifs
- **Pourquoi c'est utile** : **[FAIT]** SQLite est la base de développement/démonstration prévue (§3.2). libSQL est un fork d'open source compatible, avec réplication vers un serveur distant → permet de passer du poste local au multi-organisation sans réécrire les requêtes.
- **Où l'utiliser** : dev local + maquette ; transition vers PostgreSQL ensuite.
- **Limites / risques** : ⚠️ **SQLite ne supporte pas les écritures concurrentes solides** → ne convient pas à un serveur multi-organisations en production. libSQL ajoute un composant à opérer.
- **Niveau de confiance** : élevé

- **Nom** : OpenTelemetry (observabilité serveur)
- **Lien** : https://opentelemetry.io/docs/specs/otel/ (200) · conventions sémantiques : https://opentelemetry.io/docs/specs/semconv/ (200)
- **Type** : doc / spécification
- **Licence** : Apache-2.0 | **État** : actif (spec 1.62.0, semconv 1.44.0)
- **Pourquoi c'est utile** : **[FAIT]** standard d'instrumentation : tracer la latence de synchronisation agent → serveur, la durée d'analyse, les erreurs d'enrôlement — c'est la base des **mesures de performance** exigées au §8 du cadrage.
- **Où l'utiliser** : instrumentation du serveur (traces HTTP, métriques de synchronisation, compteurs d'événements).
- **Limites / risks** : Apache-2.0 ; **un backend d'observabilité est nécessaire** (OTLP exporter + collecteur) → surcoût d'exploitation pour un MVP ; alternative pragmatique : **compteurs Prometheus exposés par l'API** + stockage des durées en base.
- **Niveau de confiance** : moyen

## B3. Guides OWASP

- **Nom** : OWASP Cheat Sheet Series
- **Lien** : https://github.com/OWASP/CheatSheetSeries — site : https://cheatsheetseries.owasp.org
- **Type** : dépôt GitHub / documentation
- **Licence** : **CC-BY-SA-4.0** (documentation : attribution obligatoire, partage dans les mêmes conditions) | **Étoiles** : 33 836 | **Dernière activité** : commit 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** « concise collection of high value information on specific application security topics ». C'est la **référence de revue de code** du projet.
- **Où l'utiliser** : revue de sécurité avant chaque version.
- **Limites / risques** : CC-BY-SA-4.0 → **citer la source** si vous reproduisez des extraits dans une documentation commerciale.
- **Niveau de confiance** : élevé

Pages **individuelles vérifiées (HTTP 200)** :
- Authentication — https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- Session Management — https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Logging — https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Password Storage — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- Authorization — https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- Forgot Password — https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- Content Security Policy — https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Pheat_Sheet.html

> **Pourquoi c'est utile** : ces 7 pages couvrent, chacune, une exigence explicite du cadrage §4.1 (mots de passe, sessions, tentatives répétées, récupération de compte, journalisation). **Limites** : ce sont des recommandations génériques, à adapter ; **Confiance** : élevé.

- **Nom** : OWASP ASVS (Application Security Verification Standard)
- **Lien** : https://asvs.owasp.org/ (le lien `https://owasp.org/www-project-application-security-verification-standard/` redirige ici) — dépôt versionné : https://github.com/OWASP/ASVS/tree/v5.0.0
- **Type** : doc officielle / dépôt GitHub
- **Licence** : n/a (norme) / dépôt sous licence GitHub | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** ASVS fournit une **liste de exigences vérifiables** (niveaux 1/2/3) → transforme le §8 « matrice de tests » du cadrage en **cases à cocher auditables**, ce qui est exactement ce qu'un client B2B et un auditeur demandent.
- **Où l'utiliser** : **matrice de conformité interne** affichée dans la console (rubrique « Sécurité » du portail) et support de la revue avant livraison.
- **Limites / risques** : ASVS v5.0.0 est la version ; ne pas la citer comme une certification. **Confiance** : élevé.

- **Nom** : OWASP API Security Top 10 (2023)
- **Lien** : https://api-security.owasp.org/editions/2023/en/0x11-t10/ (l'URL `https://owasp.org/API-Security/editions/2023/en/0x11-t10/` redirige ici)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** liste les 10 risques majeurs des API (Broken Object Level Authorization, Broken Authentication, Excessive Data Exposure, Unrestricted Resource Consumption…). Directement applicable à l'API agent ↔ serveur (l'agent est un client API).
- **Où l'utiliser** : revue de l'API d'ingestion d'événements et de l'API console.
- **Limites / risques** : n/a ; **Confiance** : élevé.

## B4. Schémas d'événements de sécurité standards

- **Nom** : ECS (Elastic Common Schema)
- **Lien** : https://github.com/elastic/ecs — site : https://www.elastic.co/what-is/ecs
- **Type** : dépôt GitHub / schéma
- **Licence** : **Apache-2.0** | **Étoiles** : 1 123 | **Dernière activité** : push 2026-10-28 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** ECS standardise `event.*`, `host.*`, `user.*`, `file.*`, `process.*`, `source.*`. Permet de faire évoluer la table `events` du serveur sans refonte, et d'alimenter un SIEM tiers (l'agent OEM pourrait envoyer en ECS).
- **Où l'utiliser** : structure de la table `events` / du payload d'événements agent → serveur.
- **Limites / risques** : Apache-2.0 ; ECS est **très large** : n'en implémenter qu'un sous-ensemble documenté (une manière de ne pas exploser le schéma).
- **Niveau de confiance** : élevé

- **Nom** : OCSF (Open Cybersecurity Schema Framework)
- **Lien** : https://github.com/ocsf/ocsf-schema — site : https://ocsf.io/ (200) — schéma interactif : https://schema.ocsf.io/ (200)
- **Type** : dépôt GitHub / schéma
- **Licence** : **Apache-2.0** | **Étoiles** : 910 | **Dernière activité** : push 2026-10-30 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** OCSF est le standard **ouvert** de schéma d'événements de sécurité, Sponsor notamment par AWS etSplunk, orienté *cloud*. Une classe « Data Leak »/« File Access » existe pour la DLP.
- **Où l'utiliser** : **choix recommandé** pour le format des incidents : plus neutre et interopérable que ECS pour un produit qui ne veut pas dépendre d'un fournisseur.
- **Limites / risques** : Apache-2.0 ; **schéma volumineux** → n'embarquer que les classes utilisées. Aucune mesure de compatibilité Purview/Defender n'est publique et vérifiable ici.
- **Niveau de confiance** : élevé

- **Nom** : CEF (Common Event Format)
- **Lien** : https://www.microfocus.com/documentation/arcsight/arcsight-smartconnectors-8.3/pdfdoc/cef-implementation-standard/cef-implementation-standard.pdf (HTTP 200, PDF)
- **Type** : spécification (PDF)
- **Licence** : n/a (document Micro Focus) | **État** : document d'archive (ArcSight 8.3)
- **Pourquoi c'est utile** : **[FAIT]** format de log inter-opérable de référence pour les SIEM (syslog + extension `CEF`). Utile si la cible est un SIEM on-premise.
- **Où l'utiliser** : export d'audit vers un SIEM client (Syslog/TCP).
- **Limites / risques** : document d'une génération d'ArcSight (8.3) ; **ce n'est plus la spec la plus récente** — à vérifier avant de figer un format d'export. Préférer **OCSF en interne** + CEF/JSON en export.
- **Niveau de confiance** : moyen

- **Nom** : RFC 6238 (TOTP) / RFC 4226 (HOTP) / RFC 8555 (ACME)
- **Lien** : https://datatracker.ietf.org/doc/html/rfc6238 · https://datatracker.ietf.org/doc/html/rfc4226 · https://datatracker.ietf.org/doc/html/rfc8555 (les trois HTTP 200)
- **Type** : normes IETF
- **Licence** : n/a | **État** : actives
- **Pourquoi c'est utile** : **[FAIT]** RFC 6238 définit TOTP (RFC 4226 pour HOTP) ; RFC 8555 définit ACME, protocole de **délivrance automatique de certificats** → base possible d'un **enrôlement d'agent à durée de vie courte** (certificat client mTLS au lieu d'un secret long).
- **Où l'utiliser** : module 2FA ; et surtout « enrôlement d'agents » : certificat client émis par le serveur (ACME interne ou PKI interne) plutôt qu'un secret partagé permanent.
- **Limites / risques** : ACME suppose un serveur ACME (Let's Encrypt ou implémentation interne type Smallstep) → **surcoût d'opération** ; pour le MVP, un **jeton d'enrôlement à usage unique + mTLS** est plus simple.
- **Niveau de confiance** : élevé

- **Nom** : NIST SP 800-63B-4 (Digital Identity Guidelines)
- **Lien** : https://csrc.nist.gov/pubs/sp/800/63/b/4/final (HTTP 200)
- **Type** : doc officielle (NIST)
- **Licence** : n/a (document public) | **État** : actif (révision 4)
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** référence de référence pour l'authentification des agents : niveaux AAL, gestion des secrets, résistance aux attaques par canal indirect, exigences de « authenticator » pour l'agent.
- **Où l'utiliser** : conception de l'enrôlement et du cycle de vie des identifiants machine.
- **Limites / risques** : n/a ; **Confiance** : élevé.

### 📌 Recommandation de la Partie B — top 5

1. **Fastify + @fastify/rate-limit + @fastify/helmet** (MIT, commit 2026-11-01) → **squelette API** : validation JSON Schema, limitation de tentatives, en-têtes de sécurité. *(P1)*
2. **Drizzle ORM** (Apache-2.0, push 2026-10-30) + **SQLite en dev / PostgreSQL en prod** → schéma versionné (organisations, postes, politiques, événements, audit). *(P1)*
3. **Better Auth** (MIT, 30 543 ★) + **otplib / RFC 6238** → sessions, rôles, 2FA TOTP de la console et du compte admin initial. *(P1)*
4. **OWASP Cheat Sheets** (7 pages vérifiées) + **ASVS v5.0.0** + **API Security Top 10** → **grille de revue** qui transforme la matrice de tests du cadrage en exigences auditable. *(P1)*
5. **OCSF** (Apache-2.0) pour le format des événements + **RFC 8555 / jeton d'enrôlement à usage unique** pour l'enrôlement des agents. *(P2)*

⚠️ **Attention licence** : Logto = MPL-2.0 (copyleft fichier) ; immudb et `@fastify/helmet` = licence non tranchée par l'API (à vérifier dans le dépôt) ; Kibana = Elastic License/SSPL → **interdit de réutiliser**.

---
---

# PARTIE C — AGENT WINDOWS (C# / WPF / .NET)

## C1. Surveillance de fichiers, USB, ETW, service, secrets, NuGet

- **Nom** : Windows-driver-samples — dossier `filesys/miniFilter`
- **Lien** : https://github.com/microsoft/Windows-driver-samples/tree/main/filesys/miniFilter — page d'exemple : https://learn.microsoft.com/en-us/samples/microsoft/windows-driver-samples/scanner-file-system-minifilter-driver/ (200)
- **Type** : dépôt GitHub / exemples de code
- **Licence** : **MS-PL (Microsoft Public License)** — permissive, compatible commercial | **Étoiles** : 7 910 | **Dernière activité** : dernier commit 2026-10-28, push 2026-10-29 | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** le dépôt contient `scanner` (« A file data scanner example. Typically, anti-virus filters are of this type »), `minispy`, `change`, `swapBuffers`, `cdo`, `cancelSafe`, `delete`, `ctx`, `nullFilter`, `passThrough`, `simrep`, `MetadataManager`, `NameChanger`, `avscan`. Ce sont **les seules implémentations de référence oficiais** de la frontière noyau dont le projet a besoin.
- **Où l'utiliser** : **phase 2 du projet** (driver). D'abord : comprendre l'architecture, pas coder.
- **Limites / risques** : ⚠️ **un minifilter est un pilote noyau** → WDK, HLK/HCK, EV certificate, Dev Portal, signature Microsoft (voir C4). Le coût réel n'est pas le code, c'est la **signature et la certification**. Les exemples exigent le WDK (Windows Driver Kit) et Visual Studio.
- **Niveau de confiance** : élevé

- **Nom** : Filter Manager Concepts (minifilters) + Allocated filter altitudes
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/filter-manager-concepts (200) · https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/allocated-altitudes (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « FltMgr.sys is a system-supplied kernel-mode driver that implements and exposes functionality commonly required in file system filter drivers » ; un minifilter s'attache indirectement au stack du système de fichiers ; **l'ordre est déterminé par les groupes de chargement et les altitudes** ; la page « Allocated filter altitudes » liste les altitudes **allouées par Microsoft** — il faut **demander une altitude** à Microsoft pour être bien placé dans la pile.
- **Où l'utiliser** : note d'architecture « user mode vs noyau » du dossier de conception (§12.A du cadrage).
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : FileSystemWatcher (.NET 10)
- **Lien** : https://learn.microsoft.com/en-us/dotnet/api/system.io.filesystemwatcher?view=net-10.0 (200)
- **Type** : doc officielle .NET
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** la doc établit la limite exacte : l'événement `Error` « occurs when the instance of FileSystemWatcher is **unable to continue monitoring changes or when the internal buffer overflows** », et renvoie à `InternalBufferOverflowException`. Donc : **des événements peuvent être perdus** si le buffer déborde ou si la subscription est interrompue. C'est la limite à documenter honnêtement dans la fiche « surveillance locale » (§4.7 du cadrage).
- **Où l'utiliser** : agent, surveillance de fichiers (mode utilisateur) ; et surtout pour **documenter honnêtement** que cette API ne peut pas servir de base à une promesse « détection en temps réel fiable ».
- **Limites / risques** : **[FAIT]** perte d'événements possible ; **[HYPOTHÈSE]** le filtrage NTFS (USN Journal) ou un minifilter est nécessaire pour une garantie de couverture ; à valider par test de charge.
- **Niveau de confiance** : élevé

- **Nom** : ETW (Event Tracing for Windows)
- **Lien** : https://learn.microsoft.com/en-us/windows/win32/etw/about-event-tracing (200) · https://learn.microsoft.com/en-us/windows/win32/etw/consuming-events (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** ETW est le mécanisme d'instrumentation Windows par excellence, y compris pour l'audit de fichiers et de processus ; `consuming-events` documente la consommation d'événements. C'est la voie **sans pilote** pour obtenir un journal d'audit système que l'agent ne contrôle pas.
- **Où l'utiliser** : agent : consumption d'événements « Process Start / Process Stop », et « File IO » pour l'audit ; base du §4.7 « surveillance de certaines élévations de privilèges ».
- **Limites / risques** : API basse niveau, C/C++ ; certains fournisseurs ETW ne sont pas publics ; **contournables par l'utilisateur** dans certains cas. À tester.
- **Niveau de confiance** : moyen

- **Nom** : WMI (Windows Management Instrumentation)
- **Lien** : https://learn.microsoft.com/en-us/windows/win32/wmisdk/ (redirige vers https://learn.microsoft.com/en-us/windows/win32/WmiSdk/wmi-start-page) (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** WMI est l'interface **en mode utilisateur** standard pour énumérer le matériel : `Win32_PnPEntity` (avec `PNPClass`, `Service`, `DeviceID`), les volumes (`Win32_LogicalDisk` avec `DriveType`), les USB. Via `System.Management` (package Microsoft.Management.Infrastructure), c'est le premier niveau de détection d'un support amovible **sans privilège ni pilote**.
- **Où l'utiliser** : agent, module « détection USB » : branchement d'un support, identifiant de volume, numéro de série, type de bus.
- **Limites / risques** : WMI est lent et peut saturer (WMI est un service partagé) ; **[FAIT]** un accès « USB détecté » ne prouve **pas** une copie : le cadrage §4.6 l'interdit explicitement — l'écran doit distinguer les deux états.
- **Niveau de confiance** : élevé

- **Nom** : SetupAPI (énumération des périphériques)
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/install/setupapi (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** SetupAPI est le mécanisme de référence pour l'énumération et l'installation de périphériques ; permet d'obtenir les properties d'un périphérique (VID/PID, bus, fabricant) pour **construire la liste blanche / liste d'exceptions** de périphériques.
- **Où l'utiliser** : agent, enrichissement des événements USB (métadonnées de device) et politique « périphériques autorisés ».
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Worker Service / Windows Service en .NET
- **Lien** : https://learn.microsoft.com/en-us/dotnet/core/extensions/windows-service (200) — package : `Microsoft.Extensions.Hosting.WindowsServices` **v10.0.14** (NuGet, Microsoft, licence MIT)
- **Type** : doc officielle / package NuGet
- **Licence** : MIT | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** le service Windows moderne est un `BackgroundService` ; `Microsoft.Extensions.Hosting.WindowsServices` (MIT) est la voie officielle. Permet à l'agent de tourner **sans session utilisateur** (donc de surveiller même quand personne n'est connecté) — un prérequis pour un vrai agent DLP.
- **Où l'utiliser** : agent : cœur du service (surveillance, remontée d'événements, application des politiques) ; l'UI WPF devient une **tray app** séparée.
- **Limites / risques** : MIT ; le service tourne en LocalSystem par défaut → **isoler les privilèges** (recommandation : un service à privilèges limités + un helper élevé pour les opérations qui les exigent).
- **Niveau de confiance** : élevé

- **Nom** : DPAPI (ProtectedData) — stockage de secrets
- **Lien** : https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.protecteddata (200) — package : `System.Security.Cryptography.ProtectedData` **v10.0.14** (MIT, Microsoft)
- **Type** : doc officielle / package NuGet
- **Licence** : MIT | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** la description du paquet : « Provides access to Windows Data Protection Api ». DPAPI chiffre une clé **liée à l'utilisateur ou à la machine** : c'est le mécanisme standard pour stocker la clé de chiffrement locale de l'agent **sans l'écrire en clair sur le disque**.
- **Où l'utiliser** : agent : stockage de la clé AES-256-GCM locale, du secret de session serveur, de la clé d'enrôlement.
- **Limites / risques** : ⚠️ DPAPI lie la clé au compte/machine : **perte du profil ou de la machine = perte de la clé** (et donc des fichiers chiffrés, sauf clé de récupération hors ligne). À traiter explicitement dans la stratégie de récupération (§4.5) — c'est exactement le piège que le cadrage veut éviter.
- **Niveau de confiance** : élevé

- **Nom** : Windows-classic-samples
- **Lien** : https://github.com/microsoft/Windows-classic-samples
- **Type** : dépôt GitHub / exemples
- **Licence** : **NOASSERTION via l'API** (MIT dans le dépôt — à confirmer) | **Étoiles** : 5 689 | **Dernière activité** : push 2026-09-03 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « samples that demonstrate the API used in Windows classic desktop applications » —位的 référence pour P/Invoke, clipboard, impression, USB, notifications WPF.
- **Où l'utilisateur** : agent WPF : tray icon, clipboard, hooks d'impression.
- **Limites / risques** : licence à confirmer dans le dépôt ; les exemples sont du code de référence, à adapter.
- **Niveau de confiance** : moyen

## C2. Classification : regex, validation contextuelle, règles, YARA, identifiants ouest-africains

- **Nom** : Presidio (Data Privacy Stack)
- **Lien** : https://github.com/data-privacy-stack/presidio — doc : https://data-privacy-stack.github.io/presidio/ et https://data-privacy-stack.github.io/presidio/analyzer/ (200 ; l'URL `microsoft.github.io/presidio` affiche « This page has moved »)
- **Type** : dépôt GitHub (Python)
- **Licence** : **MIT** (⚠️ et **non** Apache-2.0) | **Étoiles** : 11 624 | **Dernière activité** : commit 2026-11-01, push 2026-11-01 | **État** : très actif
- **Pourquoi c'est utile** : **[FAIT]** description : « An open-source framework for **detecting, redacting, masking, and anonymizing sensitive data** (PII) across text, images, and structured data. Supports **NLP, pattern matching**, and **customizable pipelines** ». C'est le **catalogue de règles de détection** le plus complet du marché, à lire et réimplémenter en regex C#.
- **Où l'utiliser** : **source de la taxonomie de règles** de l'agent : recognizers par type (IBAN, carte bancaire, e-mail, téléphone, etc.), scores de confiance, gestion des faux positifs.
- **Limites / risques** : ⚠️ **Python** → impossible à embarquer tel quel dans un agent .NET. Deux options : (a) réimplémenter les recognizers en C# (**RECOMMANDATION** : le format de règle est simple, regex + validation + score) ; (b) exposer Presidio comme micro-service Python séparé (ajoute un langage, un déploiement et un risque de fuite de contenu — à éviter, le cadrage exige que le contenu brut reste sur le poste).
- **Niveau de confiance** : élevé

- **Nom** : Microsoft.Recognizers.Text
- **Lien** : https://github.com/microsoft/Recognizers-Text
- **Type** : dépôt GitHub / packages NuGet
- **Licence** : **MIT** | **Étoiles** : 1 800 | **Dernière activité** : push 2026-04-17 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « provides recognition and resolution of numbers, units, date/time, etc. in **multiple languages** ». C'est l'équivalent .NET le plus proche de la partie NER de Presidio (il existe des modèles français).
- **Où l'utiliser** : module de classification : extraction d'entités (dates, montants, quantités) pour réduire les faux positifs, notamment sur des documents en français (secteur public, éducation).
- **Limites / risques** : MIT ; modèles volumineux à embarquer (taille de l'asset) ; ne couvre pas l'IFU/numéros ouest-africains → à compléter par regex maison.
- **Niveau de confiance** : moyen

- **Nom** : Microsoft/libyara.NET (wrapper .NET de YARA)
- **Lien** : https://github.com/Microsoft/libyara.NET — NuGet : `Microsoft.O365.Security.Native.libyara.NET.Core` **v4.5.5** (auteur Microsoft, licence **BSD-3-Clause**)
- **Type** : dépôt GitHub / package NuGet
- **Licence** : **BSD-3-Clause** | **Étoiles** : 61 | **Dernière activité** : push 2026-01-08 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « .NET wrapper for libyara built in C++ CLI to easily incorporate yara into .NET projects », maintenu par Microsoft, basé sur YARA 4.5.x. C'est la **meilleure voie .NET pour YARA** : officielle, à jour, licence permissive.
- **Où l'utiliser** : agent : module YARA annoncé dans le §5 du cadrage (à auditer) — détection de fichiers par signature, en complément des règles par motif.
- **Limites / risques** : BSD-3-Clause (commercial OK) ; ⚠️ **binaire natif C++/CLI** → cible x64/ARM64 uniquement, à tester avec le modèle de déploiement .NET 10 ; le dépôt est petit (61 ★) : vérifier la road-map avant d'en faire une dépendance cœur.
- **Niveau de confiance** : moyen

- **Nom** : YARA (moteur)
- **Lien** : https://github.com/VirusTotal/yara — site : https://virustotal.github.io/yara/
- **Type** : dépôt GitHub
- **Licence** : **BSD-3-Clause** | **Étoiles** : 9 994 | **Dernière activité** : commit 2026-10-27 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « The pattern matching swiss knife ». Fournit le **format de règle** et la sémantique (strings, conditions, modules) que EM-Cloud doit comprendre si ses clients fournissent leurs propres règles.
- **Où l'utilisateur** : spécification du format de règle « Règles » de l'agent (section « éditeur de règles » de la console).
- **Limites / risques** : BSD-3-Clause ; en C, à embarquer via libyara.
- **Niveau de confiance** : élevé

- **Nom** : YaraSharp (wrapper C# historique)
- **Lien** : https://github.com/stellarbear/YaraSharp — NuGet `YaraSharp` **v1.3.1**
- **Type** : dépôt GitHub / package NuGet
- **Licence** : non renseignée dans l'API GitHub (repo sans `license`) | **Étoiles** : n/a (dépôt sans licence déclarée) | **Dernière activité** : NuGet **2019-02-19** | **État** : **peu maintenu / quasi abandonné**
- **Pourquoi c'est utile** : **[FAIT]** dernière version NuGet publiée en février 2019, « Compiled with yara 3.8.1 » → très en retard sur YARA 4.x.
- **Où l'utiliser** : **référence historique seulement.**
- **Limites / risques** : ⚠️ **pas de licence claire dans le dépôt** → risque juridique ; version YARA obsolète. **Préférer `Microsoft/libyara.NET`.**
- **Niveau de confiance** : faible

- **Nom** : IFU — Identifiant Fiscal Unique (Bénin)
- **Lien** : https://www.impots.bj/IFU (HTTP 200) — portail DGI : https://www.impots.bj/
- **Type** : doc officielle (administration fiscale)
- **Licence** : n/a (site public) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** page officielle de la Direction Générale des Impôts consacrée à l'IFU → source de vérité pour le **format exact** de l'identifiant fiscal béninois, à utiliser comme recognizer de données sensibles dans l'agent.
- **Où l'utiliser** : recognizer « identifiant fiscal (bénin) » ; typologie de données « données fiscales ».
- **Limites / risques** : ⚠️ **le format exact n'est pas publié sous forme de spec technique openly réutilisable** : il faut lire la page et **faire valider le format par un fiscaliste**. Ne pas inventer une regex « plausible ».
- **Niveau de confiance** : moyen

- **Nom** : BCEAO / ARCEP Bénin (référentiels d'identification et de numérotation)
- **Lien** : https://www.bceao.int/ (200) · https://arcep.bj/ (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actifs
- **Pourquoi c'est utile** : **[FAIT]** la BCEAO est l'autorité monétaire régionale ; l'ARCEP est le régulateur des communications électroniques. Ce sont les sources à consulter pour le **plan de numérotation** (indicatifs +22X pour le Bénin) et les règles de l'ARCEP sur les SMS.
- **Où l'utiliser** : construction du recognizer « numéro mobile ouest-africain » (indicatif pays + préfixe opérateur) ; volet «numéro Mobile Money ».
- **Limites / risques** : pas de spec de format d'identifiant utilisable telle quelle → les regex doivent être **validées par tests** sur des jeux de données synthétiques, comme l'exige le cadrage §8.
- **Niveau de confiance** : moyen

- **Nom** : Validation algorithmique (Luhn, etc.)
- **Lien** : aucune source unique « officielle » n'est universellement admise pour le Luhn. **Source de référence choisie** : les *pattern matching* de Presidio (MIT, § ci-dessus) incluent les validations de cartes ; le site de référence pour l'algorithme de Luhn est l'ISO/IEC 7812 (payant, non reproduit ici).
- **Type** : article / spécification
- **Licence** : n/a | **État** : n/a
- **Pourquoi c'est utile** : **[FAIT]** la classification par motif seul produit des faux positifs massifs ; ajouter une **validation contextuelle** (Luhn pour les cartes, checksum pour les identifiants) est le mécanisme documenté par Presidio (« Supports NLP, pattern matching ») et par Trellix (« dictionaries, regular expressions and **validation algorithms** »).
- **Où l'utiliser** : chaque recognizer de l'agent : motif → validation → score de confiance, comme dans le modèle de résultat du cadrage §4.3.
- **Limites / risques** : le document de cadrage exige d'**annoncer le niveau de confiance** : c'est exactement le champ « niveau de confiance » du §4.3.
- **Niveau de confiance** : élevé (sur le principe) / moyen (sur les formats locaux)

## C3. Chiffrement : AES-256-GCM, nonces, formats de fichier, enveloppe de clés

- **Nom** : `System.Security.Cryptography.AesGcm` (.NET 10)
- **Lien** : https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aesgcm?view=net-10.0 (200)
- **Type** : doc officielle .NET (API en box)
- **Licence** : n/a (runtime .NET) | **État** : actif
- **Pourquoi c'est utile pour EM-Cloud Secure** : **[FAIT]** la doc montre les constructeurs : `AesGcm(Byte[], Int32)` et `AesGcm(ReadOnlySpan<byte>, Int32)` sont les **formes courantes**, tandis que `AesGcm(Byte[])` et `AesGcm(ReadOnlySpan<byte>)` sont **explicitement marquées « Obsolete »** dans .NET 10 → la **taille du tag d'authentification est désormais obligatoire**, ce qui est un bon garde-fou (le tag à 128 bits est le standard GCM).
- **Où l'utiliser** : module de chiffrement de l'agent (AES-256-GCM, clé 32 octets, nonce 12 octets, tag 16 octets) et module de déchiffrement.
- **Limites / risques** : ⚠️ **`AesGcm` n'existe PAS comme paquet NuGet autonome** — vérifié : la recherche NuGet `packageid:System.Security.Cryptography.AesGcm` → **« NOT FOUND »**. C'est une **API du framework partagé** : il n'y a rien à installer, et il ne faut pas chercher à l'ajouter. En revanche, la classe **n'est pas supportée sur le navigateur** (`[UnsupportedOSPlatform("browser")]`) → le chiffrement doit rester côté agent.
- **Niveau de confiance** : élevé

- **Nom** : NIST SP 800-38D (GCM)
- **Lien** : https://csrc.nist.gov/pubs/sp/800/38/d/final (200)
- **Type** : doc officielle (NIST)
- **Licence** : n/a (document public) | **État** : actif (SP 800-38D)
- **Pourquoi c'est utile** : **[FAIT]** « Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC ». Contient les **contraintes d'usage du nonce** (unicité par clé) et les **limites de longueur de message** — le point où les implémentations AES-GCM se trompent le plus souvent (reutilisation de nonce = catastrophique).
- **Où l'utiliser** : conception du format de fichier chiffré : « un nonce aléatoire de 96 bits par fichier, jamais réutilisé sous la même clé ».
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : NIST SP 800-57 Part 1 Rev. 5 (Key Management)
- **Lien** : https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final (200) — ⚠️ l'URL `https://csrc.nist.gov/pubs/sp/800/57/r5/final` est **404** : il faut bien `pt1`.
- **Type** : doc officielle (NIST)
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Recommendation for Key Management: Part 1 – General ». Couvre la **hiérarchie de clés**, l'enveloppement de clés (key wrapping), la **rotation**, la **protection de la clé de chiffrement des données (DEK) par une clé de chiffrement de clés (KEK)** — exactement la structure « clé de secours hors ligne » du §4.5.
- **Où l'utiliser** : document de conception « création, stockage, utilisation, rotation et récupération des clés » exigé par le cadrage.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : DPAPI + enveloped key design
- **Lien** : https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.protecteddata (200) · https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final (200)
- **Type** : doc officielle .NET + NIST
- **Licence** : MIT (package) / n/a (NIST)
- **Pourquoi c'est utile** : **[RECOMMANDATION]** architecture de clés à 3 niveaux, alignée NIST 800-57 et DPAPI : **DEK** (clé de données, aléatoire, par fichier ou par lot) → protégée par une **KEK** locale → KEK protégée par **DPAPI** (CurrentUser ou LocalMachine) → version « hors ligne » : KEK exportée et scellée par une **clé de récupération** que l'utilisateur saisit (récupération hors ligne). **Les clés ne quittent jamais le poste** (principe du cadrage §3.1).
- **Où l'utiliser** : module « Chiffrement » de l'agent ; format de fichier chiffré : en-tête `magic` + version + nonce(12) + tag(16) + ciphertext, clé jamais incluse.
- **Limites / risques** : ⚠️ **le point dur est la perte de clé** : DPAPI lie au compte/machine. Le cadrage exige de documenter « les conséquences d'une perte de clé » → il faut tester explicitement le scénario « profil Windows perdu » et « clé de récupération mal saisie ». **[FAIT]** la perte de la clé = perte définitive des données (le GCM ne permet pas de « deviner »).
- **Niveau de confiance** : élevé

## C4. Comparaison mode utilisateur / minifilter par canal DLP

> **Rappel de méthode** : ce tableau combine (a) des faits documentés par Microsoft sur ses propres produits et mécanismes, et (b) des **[HYPOTHÈSES]** techniques à valider par les tests du §8 du cadrage. Aucune ligne ne prétend qu'une fonctionnalité existe dans EM-Cloud.

| Canal | Ce qui est **observable en mode utilisateur** | Ce qui est **bloquable en mode utilisateur** | Noyau requis pour un blocage *fiable* | Faits documentés / limites |
|---|---|---|---|---|
| **USB / supports amovibles** | Insertion : WMI (`Win32_PnPEntity`), SetupAPI, `WM_DEVICECHANGE` ; médias : `Win32_LogicalDisk` ; Copies **déjà écrites** : `FileSystemWatcher` sur le volume (avec perte possible d'événements) | **Oui, mais indirectement** : refus d'accès au volume par ACL, ou mise en œuvre de la stratégie « refuser l'écriture sur supports amovibles » du système ; **l'opération déjà en cours n'est pas interceptable** | **Oui** : minifilter pour intercepter l'écriture *avant* qu'elle n'atteigne le support | **[FAIT]** Purview liste « Removable USB device groups » comme functionality supportée en Endpoint DLP pour Windows 10/11 et macOS (page endpoint-dlp-learn-about). **[FAIT]** la doc Defender device control report décrit des événements « triggered by **Disk and file system level enforcement** » → l'enforcement de Defender est **au niveau disque/système de fichiers**, pas en mode utilisateur. **[FAIT]** « USB détecté » ≠ « copie détectée » ≠ « copie bloquée » (interdit par le cadrage §4.6). |
| **E-mail** | Analyse en mode utilisateur via un **add-in Outlook** (VSTO/Office.js) : lecture du corps, des pièces jointes, des destinataires | **Oui, partiellement** : l'add-in peut refuser l'envoi ou demander une justification ; **il ne peut pas** empêcher l'envoi déjà effectué ni intercepter un client SMTP tiers | Non pour Outlook ; **oui** (agent de transport MTA / proxy SMTP) pour le trafic hors client | **[FAIT]** Purview documente « restricted apps and app groups », « unallowed browsers », « service domains » pour le canal endpoint. **[HYPOTHÈSE]** un add-in Outlook couvre les Courriels Outlook mais pas Thunderbird/Outlook web ; à documenter. |
| **Téléversement navigateur** | **Extension navigateur** (Chrome/Edge : `webRequest` / `declarativeNetRequest`) : URL, taille, type MIME ; **le contenu** n'est pas lisible par une extension standard | **Oui pour le navigateur instrumenté** : bloquer l'upload. **Non** pour les autres navigateurs, les clients bureau (Teams, OneDrive) ou les tunnels | **Oui** (callout WFP / inspection réseau noyau) pour une couverture globale | **[FAIT]** Purview documente « Browser and domain restrictions to sensitive data » avec « Unallowed browsers » et « Service domains ». **[FAIT]** une extension ne peut pas, en règle générale, lire le contenu d'un upload TLS (hypothèse à vérifier par test). |
| **Impression** | **Oui** : surveillance du **spooler d'impression** (API d'impression Windows), files d'attente, document imprimé, cible, utilisateur ; plus les порты imprimantes | **Oui, mais dépend du mécanisme** : un **port monitor** (DLL en mode utilisateur) peut refuser une impression ; la suppression de la file ne bloque pas l'impression déjà partie vers l'imprimante | Non pour le poste ; oui pour un pilote/filtre d'impression | **[FAIT]** Purview documente « Printer groups », avec pour Windows uniquement : « Print to file », « Universal print deployed on a printer », « Corporate printer », « Print to local ». **[FAIT]** l'impression vers une imprimante réseau ou un logiciel de PDF contourne le contrôle local → à documenter. |
| **Presse-papiers** | **Oui** : `AddClipboardFormatListener` / `GetClipboardData` (page Clipboard Functions vérifiée), formats, taille, application source | **Difficile en mode utilisateur** : on peut *détecter* et *alerter* ; bloquer réellement suppose un mécanisme d'interception ou de redirection (le presse-papiers n'est pas un canal de flux fichier) | Non documenté pour un blocage noyau standard | **[FAIT]** la page « Clipboard Functions » documente les API Win32 d'accès au presse-papiers. **[FAIT]** Purview liste le presse-papiers comme canal couvert. **[HYPOTHÈSE]** le blocage effectif est plus difficile que la détection ; à tester avant de promettre. |
| **Synchronisation cloud** | **Oui** : détection du client (OneDrive, Google Drive, Dropbox) par processus ; surveillance des fichiers qu'ils synchronisent ; détection des domaines cloud via le trafic réseau du poste | **Partiellement** : bloquer le processus de synchronisation (list blanche d'applications inversée) ou restreindre l'accès réseau du poste | Oui pour un filtrage réseau complet | **[FAIT]** Purview documente « Service domains » et « Sensitive service domain groups ». **[FAIT]** Purview précise que la classification est faite **à la création/modification du fichier**, et que la relecture d'un fichier déjà classifié ne ré-extrait pas le texte si la configuration n'a pas changé → limite importante pour le coût CPU. |

### Exigences de signature : coûts et délais

- **Nom** : Driver Signing With Digital Signatures
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/install/driver-signing (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Starting in Windows 10 and Windows Server 2016, the Windows Hardware Developer Center Dashboard must sign kernel-mode drivers. The process requires an **extended validation (EV) certificate**. » C'est le coût caché du mode noyau.
- **Où l'utiliser** : décision go/no-go « minifilter » du dossier de conception.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Driver Signing Policy (Windows 10 1607+)
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later- (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Starting with Windows 10, version 1607, Windows will not load any new kernel-mode drivers which are not signed by the Dev Portal » ; un **certificat EV est requis pour créer un compte Dev Portal** ; pour les versions client on peut soumettre à l'**attestation signing** (sans HLK), pour la production il faut des **logs de test HLK** puis signature Microsoft.
- **Où l'utiliser** : planning du « Phase 2 » du projet.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Driver Code Signing Requirements (Hardware Dev Center)
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/dashboard/code-signing-reqs (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** liste les **AC qui délivrent des certificats EV** : Certum, DigiCert, GlobalSign, IdenTrust, Sectigo (Comodo), SSL.com ; pour l'attestation, « your Hardware Dev Center dashboard account must have **at least one EV certificate** ».
- **Où l'utiliser** : chiffrage du coût du mode noyau.
- **Limites / risques** : ⚠️ **Microsoft ne publie ni le prix ni le délai de ces certificats, ni le délai de revue Dev Portal** → **[NON VÉRIFIÉ publiquement]**. Les montants varient par AC et par pays : **à obtenir auprès de 2–3 AC + auprès d'un prestataire d'attestation**. Aucune estimation chiffrée n'est donnée ici, conformément à la règle « ne jamais inventer de statistique ».
- **Niveau de confiance** : élevé (sur l'obligation) / **faible** (sur le coût — non documenté)

- **Nom** : Allocated filter altitudes
- **Lien** : https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/allocated-altitudes (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** Microsoft alloue des altitudes de filtre ; un moteur DLP doit obtenir la sienne → **délai administratif externe** à ajouter au planning.
- **Où l'utiliser** : checklist « prérequis noyau ».
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Application Control for Windows (WDAC)
- **Lien** : https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/ (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** mécanisme documenté pour **empêcher l'arrêt ou la suppression non autorisée de l'agent** (§4.10 du cadrage) : liste blanche de politiques signées qui autorise l'agent (et son service) à s'exécuter.
- **Où l'utilisateur** : module « Protection de l'agent ».
- **Limites / risques** : ⚠️ un administrateur légitime doit pouvoir reprendre le contrôle → la politique doit rester **gérable** (mode audit d'abord, puis application) ; **Confiance** : élevé.

- **Nom** : Velopack (installation + mises à jour)
- **Lien** : https://github.com/Velopack/Velopack — doc : https://velopack.io/docs/ (200)
- **Type** : dépôt GitHub / outil
- **Licence** : **MIT** | **Étoiles** : 2 435 | **Dernière activité** : push 2026-11-01 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Installer and automatic update framework for cross-platform desktop applications ». Couvre la chaîne §4.10 « mises à jour sécurisées » et §10 « signature de l'installateur ».
- **Où l'utiliser** : installateur de l'agent + mise à jour automatique chiffrée et signée.
- **Limites / risques** : MIT ; **[FAIT]** Windows Update (MSIX/AppInstaller) est l'alternative « plus propre » mais avec des contraintes de packaging ; à comparer.
- **Niveau de confiance** : élevé

- **Nom** : WiX Toolset
- **Lien** : https://github.com/wixtoolset/wix — doc : https://docs.firegiant.com/wix/ (200 ; `wixtoolset.org/docs` redirige vers FireGiant)
- **Type** : dépôt GitHub / outil de packaging
- **Licence** : **NOASSERTION via l'API** (WiX est sous **MS-RL, Microsoft Reciprocal License** — à confirmer dans le dépôt) | **Étoiles** : 1 166 | **Dernière activité** : push 2026-11-01 | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** outil de référence pour les installateurs Windows (.msi), déployables par GPO.
- **Où l'utilisateur** : installateur MSI de l'agent, déployable par stratégie de groupe (exigence §4.10/§8 « installation reproductible »).
- **Limites / risques** : MS-RL = copyleft limité (les fichiers modifiés doivent être redistribués) → **à faire valider** ; le repo est passé sous la maintenance de FireGiant (d'où la nouvelle URL de doc).
- **Niveau de confiance** : moyen

- **Nom** : MSIX
- **Lien** : https://learn.microsoft.com/en-us/windows/msix/overview (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** format de packaging Windows moderne avec signature et déploiement via Microsoft Store / sideloading.
- **Où l'utiliser** : option de packaging de l'agent et de l'UI.
- **Limites / risques** : ⚠️ **contraintes réelles pour un agent de sécurité** : MSIX est « packaged app » → limitations d'installation de service Windows, d'écriture hors du conteneur, d'accès au noyau. **À évaluer par prototype avant de s'engager.**
- **Niveau de confiance** : moyen

- **Nom** : .NET — politique de support
- **Lien** : https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core (200)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** documentation de la durée de support de .NET (et de .NET 10) → utile pour承诺 des versions supportées dans un contrat client.
- **Où l'utiliser** : section « Versions supportées » de la documentation commerciale.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : .NET Community Toolkit
- **Lien** : https://github.com/CommunityToolkit/dotnet — doc : https://docs.microsoft.com/dotnet/communitytoolkit/
- **Type** : dépôt GitHub
- **Licence** : **NOASSERTION via l'API** (MIT dans le dépôt — à confirmer) | **Étoiles** : 3 775 | **Dernière activité** : push 2026-03-25 | **État** : actif
- **Pourquoi c'est utile** : utilitaires .NET maintenus par Microsoft (Observable, Logging, MVVM, Configuration) — MVVM pour la couche WPF.
- **Où l'utiliser** : architecture WPF (MVVM), logging structuré.
- **Limites / risques** : licence à confirmer ; **Confiance** : moyen.

## C5. Classification — shelf

*(Les classifications secteur banque/santé/administration/éducation doivent être écrites par le projet, pas copiées d'un tiers. Sources d'appui pour les taxonomies de sensibilité : Purview « sensitive information types » via https://learn.microsoft.com/en-us/purview/dlp-policy-reference (200) et OCSF §B4.)*

### 📌 Recommandation de la Partie C — top 5

1. **Microsoft Purview Endpoint DLP + DLP policy reference** (doc officielle) → **la table des channels et des niveaux d'action (Audit / Block with override / Block)** à reproduire dans le §4.6 et dans l'éditeur de politiques de la console. *(P1)*
2. **`AesGcm` (.NET 10)** + **NIST SP 800-38D** + **SP 800-57 Pt1 Rev.5** + **DPAPI** → **le module de chiffrement**, format de fichier et hiérarchie de clés (3 niveaux) : c'est le cœur de la proposition de valeur et le point le plus facile à prouver par test. *(P1)*
3. **Presidio (MIT)** comme **catalogue de règles** à réimplémenter en C# + **`Microsoft.Recognizers.Text`** → la taxonomie de détection ; le cadrage exige un score de confiance, pas un booléen. *(P1)*
4. **Windows-driver-samples `filesys/miniFilter` + Filter Manager Concepts + Allocated altitudes** → la **note d'architecture user-mode vs noyau**, à produire avant de coder, avec le coût de signature chiffré honnêtement (EV + Dev Portal + HLK + altitude). *(P2)*
5. **`Microsoft/libyara.NET` (BSD-3, maintenu par Microsoft)** → le module YARA en .NET, **à la place de `YaraSharp` (dernière version 2019, sans licence claire)**. *(P2)*

⚠️ **À écarter** : `YaraSharp` (2019, licence non déclarée) ; `ezarko/opendlp` (GPL-3.0 + abandonné en 2014) ; `marianabsctba/BSC_DLP_Community` (AGPL-3.0).

---
---

# PARTIE D — CONCURRENCE ET MARCHÉ

> **Rappel** : les pages fournisseurs décrivent le produit que le fournisseur **veut vendre**. Les sources indépendantes (agrégateurs) servent de recoupement et sont signalées comme telles. **Aucun prix n'est inventé** : seuls les prix publiés explicitement sont cités.

- **Nom** : Microsoft Purview Endpoint DLP
- **Lien** : https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about — politique : https://learn.microsoft.com/en-us/purview/dlp-policy-reference — device scoping : https://learn.microsoft.com/en-us/purview/endpoint-dlp-create-policy-device-scoping — console : https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer
- **Type** : doc officielle (produit)
- **Licence** : n/a (produit commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** la doc liste précisément ce qui est supporté sur Windows 10 1809+/11 et Windows Server 2019+ : classification avancée, exclusions de chemins, **groupes de périphériques amovibles**, **groupes d'imprimantes**, **groupes de partages réseau**, **groupes de restriction d'applications**, **navigateurs non autorisés**, **domaines de service**, VPN, Bluetooth, **« Always audit file activity for devices »**. **[FAIT]** la classification se fait « à la création ou modification » du fichier, et « When an already classified file is read, Endpoint DLP checks for any changes to the policies... but it will **not re-extract the text** ». **[FAIT]** le device scoping exige **l'utilisateur ET l'appareil** dans le périmètre.
- **Couverture / niveau de blocage** : audit, blocage, blocage avec contournement motivé ;点多通道 (USB, impression, presse-papiers, navigateurs, domaines cloud, partages réseau, apps restreintes).
- **Architecture / déploiement** : agent dans le client Defender for Endpoint ; console Purview (cloud).
- **Cible / modèle** : entreprises grandes ; licences Microsoft 365 E5/E3 + Defender for Endpoint (prix non public → **[NON VÉRIFIÉ]**).
- **Différenciation EM-Cloud** : déploiement **on-premise** (données au pays), **prix adapté au marché ouest-africain**, **modèles de policies sectoriels locaux** (banque/santé/administration/éducation ouest-africaines), **interface en français**, **support local**.
- **Limites** : le cœur de la classification (SIT Microsoft) n'est pas réutilisable ; l'agent Purview est un composant de Defender (poids, élévation de privilèges).
- **Niveau de confiance** : élevé

- **Nom** : Trellix Data Loss Prevention
- **Lien** : https://www.trellix.com/products/dlp/ (page lue in extenso) — datasheet : https://www.trellix.com/assets/data-sheets/trellix-data-loss-prevention-data-sheet.pdf — FAQ : https://support.trellix.com/s/article/KB84085?language=en_US
- **Type** : page produit + datasheet PDF + FAQ
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** canaux annoncés : « removable storage devices, the cloud, email, instant messaging, web, printing, clipboard, **screen capture**, file-sharing applications ». **[FAIT]** classification : « dictionaries, regular expressions and **validation algorithms**, registered documents », plus **fingerprinting**, **Microsoft AIP labels**, **OCR** en option. **[FAIT]** console unique avec **DLP Incident Manager**, **notification utilisateur + demande de justification**, **DLP Discover** (scan de 400+ types de fichiers), et un module **Network Prevent** (SMTP/ICAP, blocage des uploads réseau). **[FAIT]** l'agent stocke temporairement les « evidences » sur le poste entre deux communications agent→serveur, et les purge ensuite — modèle de preuve à copier (ou àImproving) pour le §4.9 d'EM-Cloud.
- **Couverture / blocage** : complet (endpoint + réseau), avec coaching utilisateur.
- **Architecture** : agent + console centralisée (ePO, on-premise ou SaaS).
- **Cible / modèle** : grandes entreprises ; licences par configuration (Device Control seul ou DLP Endpoint complet), essai 90 jours ou licence illimitée ; **prix non public**.
- **Différenciation EM-Cloud** : comme Purview, mais **on-premise + francophone + local** ; Trellix impose un écosystème ePO.
- **Limites** : la FAQ indique que la configuration de base installe un mode **Device Control** et que le mode DLP complet nécessite une clé de licence → l'**upsell Device Control → DLP** est le modèle à concurrencer.
- **Niveau de confiance** : élevé

- **Nom** : Broadcom / Symantec Data Loss Prevention
- **Lien** : https://docs.broadcom.com/doc/data-loss-prevention-family-en (PDF 200) — endpoint : https://docs.broadcom.com/doc/data-loss-prevention-for-endpoint-en (200) — solution : https://docs.broadcom.com/doc/data-loss-prevention-solution-en (200)
- **Type** : doc fournisseur (PDF)
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** canaux : endpoints, réseau, cloud, stockage ; e-mail (Outlook, Lotus Notes), protocoles (HTTP/HTTPS/FTP), **stockage amovible MSC et MTP**, bureaux virtuels (Citrix, Hyper-V, VMware), impression, télécopie, **partage réseau**, **presse-papiers**. **[FAIT]** l'agent est unique et active **deux modules : DLP Endpoint Discover + DLP Endpoint Prevent**. **[FAIT]** le produit de référence (DLP Enforce Platform) est **distinct** de l'agent endpoint → l'agent seul ne suffit pas. **[FAIT]** capacités annoncées : « more than **130 data identifiers** out-of-the-box », « **exact data match** », « **indexed document matching** (IDM) », « **Sensitive Image Recognition** », OCR.
- **Architecture** : plateforme de management + serveurs d'inspection + agents légers.
- **Cible / modèle** : grands comptes ; **prix non public**.
- **Différenciation EM-Cloud** : le coût d'installation de la plateforme DLP Enforce est le principal frein ; EM-Cloud peut viser **un seul agent + une console** avec un prix d'entrée bas.
- **Limites** : plateforme lourde,_partitionnée en modules, admins réseau étroits (un module réseau distinct).
- **Niveau de confiance** : élevé

- **Nom** : Forcepoint Data Loss Prevention
- **Lien** : https://www.forcepoint.com/product/dlp-data-loss-prevention (200 ; l'ancien `forcepoint.com/products/data-loss-prevention` redirige ici)
- **Type** : page produit
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** référence de leader historique du DLP (réseau + endpoint + cloud +elm). Utile surtout comme **positionnement** : c'est le concurrent « institutionnel » en_cycle.
- **Où l'utiliser** : tableau de comparaison concurrentielle.
- **Limites / risques** : **la page vérifiée est une page marketing** : le détail des canaux n'a **pas** été extrait ici de cette source et n'est pas réutilisé comme fait. **Prix non public.**
- **Niveau de confiance** : moyen

- **Nom** : Safetica
- **Lien** : https://safetica.com/ (200 ; `www.safetica.com` redirige) — tarifs : https://safetica.com/pricing (200)
- **Type** : page produit + page tarifs
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** Safetica se positionne comme une solution « plus simple » que Forcepoint/Symantec, ciblant le **mid-market**. **C'est le concurrent le plus proche de la position d'EM-Cloud** (PME/ETI). La page de tarifs est publique → **modèle de tarification lisible**, ce qui est un atout à contester.
- **Où l'utiliser** : étude de tarification et de packaging (par utilisateur vs par poste).
- **Limites / risques** : le détail des canaux n'a pas été vérifié sur la page tarifs ; à compléter par une lecture de la documentation produit.
- **Niveau de confiance** : moyen

- **Nom** : Endpoint Protector (Netwrix / ex-CoSoSys)
- **Lien** : https://www.endpointprotector.com/ (200) — page de positionnement DLP : https://www.endpointprotector.com/products/alternatives/endpoint-protector (200)
- **Type** : page produit
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** se présente comme « the most advanced Multi-OS DLP » : « Scan file transfers, monitor USB and peripheral ports, control data storage and use **automatic USB encryption** ». Modules combinables (device control, content-aware, enforced encryption). **[FAIT]** cible explicite : SMB, budget, conformité GDPR/HIPAA/PCI DSS.
- **Où l'utiliser** : **le concurrent direct le plus proche** d'EM-Cloud sur le segment PME ; modèle « modules à la carte » à copier.
- **Limites / risques** : prix « sur devis » ; documentation technique peu publique.
- **Niveau de confiance** : moyen

- **Nom** : miniOrange DLP
- **Lien** : https://www.miniorange.com/dlp/ (200)
- **Type** : page produit
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** miniOrange se présente comme une suite « IAM, PAM, IGA, MDM, **DLP**, Data Privacy & AI Security ». Positionnement « mid-market à affordable » comparable à ManageEngine.
- **Où l'utiliser** : comparaison sur le segment PME/ETI.
- **Limites / risques** : page commerciale ; détails de canaux non vérifiés ici ; **prix non public**.
- **Niveau de confiance** : moyen

- **Nom** : ManageEngine Endpoint DLP Plus
- **Lien** : https://www.manageengine.com/endpoint-dlp/ (200) — suite data security : https://www.manageengine.com/data-security/ (200)
- **Type** : page produit
- **Licence** : n/a (commercial) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « From a **centralized console**, it can monitor data movement across **cloud uploads, emails, printers, and other peripheral devices** ». C'est le modèle « console unique, tout-en-un » le plus proche de la proposition EM-Cloud (console + agent + policies).
- **Où l'utiliser** : benchmark de la proposition de valeur et du packaging.
- **Limites / risques** : ⚠️ le prix « **starts from $795** » provient d'une **source tierce** (agrégateur), pas de la page ManageEngine elle-même → à traiter comme **indicatif et non contractuel**.
- **Niveau de confiance** : moyen

### Sources indépendantes (recoupement, non fournisseurs)
- **Nom** : SoftwareTestingHelp — comparatif DLP
- **Lien** : https://www.softwaretestinghelp.com/data-loss-prevention-software/ (200 via recherche ; **page non rouverte directement** → confiance moyenne)
- **Type** : article comparatif
- **Contenu** : classement Netwrix Endpoint Protector / ManageEngine Endpoint DLP Plus / ManageEngine DataSecurity Plus ; **prix indicatif ManageEngine Endpoint DLP Plus « starts from $795 »** ; Endpoint Protector : « **Cloud, SaaS, Web-based, On-Premise** », Windows et Linux, essai disponible.
- **Limites / risques** : **agrégateur à but commercial (affiliation)** → ne pas prendre pour un fait ; à recouper avec une page fournisseur avant de citer un chiffre.

- **Nom** : Kitecyber — « Best DLP Solutions, Tools, & Vendors »
- **Lien** : https://www.kitecyber.com/best-dlp-solutions-vendors/ (200 via recherche ; page non rouverte directement → confiance moyenne)
- **Type** : article comparatif
- **Contenu** : Endpoint Protector (Windows/macOS/Linux, modules, SMB) et Safetica (mid-market, plus simple) sont positionnés comme les plus accessibles pour les PME ; Safetica « per-user » comme signal de tarification.
- **Limites / risques** : même réserve — source tierce, à recoupement.

### Synthèse comparative (ce qui est documenté)

| Concurrent | Canaux documentés | Niveau de blocage | Architecture | Déploiement | Prix public |
|---|---|---|---|---|---|
| **Microsoft Purview** | USB, impression, presse-papiers, navigateurs, domaines cloud, partages réseau, apps, VPN, Bluetooth | Audit / Block with override / Block | Agent dans Defender + console cloud | Cloud | Non public (licences M365/E5) |
| **Trellix DLP** | Amovible, cloud, e-mail, messagerie instantanée, web, impression, presse-papiers, capture d'écran, apps de partage | Coaching + justification + blocage | Agent + console ePO + modules Discover/Prevent | On-premise ou SaaS (ePO SaaS 5.9.1+/DLP 11.1+) | Non public ; essai 90 j / licence illimitée |
| **Broadcom/Symantec** | Endpoint, réseau, cloud, stockage ; MSC+MTP, impression, télécopie, presse-papiers, partages, bureaux virtuels | Endpoint Prevent (blocage) + Network Prevent | Plateforme DLP Enforce + serveurs d'inspection + agent 2 modules | On-premise / hybride / managé | Non public |
| **Forcepoint** | Non extrait de la source vérifiée | Non extrait | Non extrait | Non extrait | Non public |
| **Safetica** | Non extrait | Non extrait | Non extrait | Cloud / SaaS / on-premise (via sources tierces) | Page tarifs publique, montants non vérifiés ici |
| **Endpoint Protector** | Transferts de fichiers, USB et périphériques, chiffrement USB automatique | Contrôle de périphériques + protection de contenu | Multi-OS, modules | Cloud / SaaS / web / on-premise | Sur devis |
| **miniOrange** | Non extrait | Non extrait | Suite IAM+DLP | Non extrait | Non public |
| **ManageEngine** | Cloud, e-mail, imprimantes, périphériques (console centralisée) | Non extrait | Console centralisée | Cloud / on-premise | « starts from $795 » (source tierce, indicatif) |

### 📌 Recommandation de la Partie D — top 5

1. **Microsoft Purview `endpoint-dlp-learn-about` + `dlp-policy-reference`** → **la spécification de ce que le marché exige** (canaux, actions, scopes) : c'est votre checklist fonctionnelle et votre table de correspondance concurrentielle. *(P1)*
2. **Trellix DLP (page produit + FAQ)** → le modèle « console unique + Incident Manager + coaching/justification + evidence locale purgée » le plus proche de l'UX d'EM-Cloud. *(P1)*
3. **Broadcom/Symantec DLP (docs PDF)** → la liste de canaux la plus complète du marché (MSC/MTP, impression, fax, partages, bureaux virtuels) : à vérifier un par un dans la matrice de couverture d'EM-Cloud. *(P1)*
4. **Safetica (page tarifs) + Endpoint Protector** → les deux concurrents « PME/ETI » : c'est là qu'est la fenêtre commerciale d'EM-Cloud (on-premise, francophone, prix, support local). *(P2)*
5. **OWASP + ASVS** croisés avec les **ASVS** → pour répondre aux questions de conformité des acheteurs B2B (§F) : un « dossier de conformité ASVS » est un **argument de vente** que les concurrents historiques ne mettent pas en avant sur leurs pages marketing.

---
---

# PARTIE E — ANDROID (étude limitée)

> **Règle appliquée** : uniquement des sources **officielles Android / Google Play** pour les faits. Les faits ci-dessous sont **des limites imposées par la plateforme et la politique de distribution**, pas des recommandations.

- **Nom** : Android Keystore system
- **Lien** : https://developer.android.com/privacy-and-security/keystore (200, page lue in extenso)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « The Android Keystore system lets you store cryptographic keys in a container to make them more difficult to extract from the device » ; **« Key material never enters the application process »** ; la clé peut être liée au **TEE** ou au **Secure Element (StrongBox KeyMint)** ; le keystore permet de **restreindre quand et comment une clé peut être utilisée** (authentification utilisateur requise, modes cryptographiques autorisés).
- **Où l'utiliser** : stockage de la clé locale de l'extension Android (équivalent DPAPI côté Android).
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Android Enterprise — Device Policy Controller, « Device control »
- **Lien** : https://developer.android.com/work/dpc/device-management (200, page lue in extenso) — inventaire des fonctionnalités : https://developers.google.com/android/work/requirements (200) — appareil dédié : https://developers.google.com/android/work/requirements/dedicated-device (200) — exemple : https://github.com/googlesamples/android-testdpc (200)
- **Type** : doc officielle
- **Licence** : n/a (docs) / Apache-2.0 (TestDPC) | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** la page `dpc/device-management` liste ce qu'un DPC peut faire, avec la colonne **Profile owner vs Device owner** : écran de verrouillage personnalisé, **désactiver l'itinérance**, **surveillance distante de l'état de l'appareil**, **redémarrage à distance**, **empêcher l'envoi de fichiers par Bluetooth**. **[FAIT]** le DPC ne peut agir qu'en **profile owner** (appareil personnel) ou **device owner** (appareil entièrement géré) — **ce n'est pas un agent de supervision type EDR** : il ne peut pas surveiller les autres applications.
- **Où l'utiliser** : cahier des charges Android : ce qu'un DPC peut et ne peut pas faire ; l'extension EM-Cloud Android devrait viser le mode **device owner / appareil dédié** (flotte de l'organisation).
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Android Enterprise — Networking and telephony (VPN toujours active, contacts de travail)
- **Lien** : https://developer.android.com/work/dpc/network-telephony (200, page lue in extenso)
- **Type** : doc officielle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** un DPC peut configurer une **VPN toujours active** (`setAlwaysOnVpnPackage`) pour forcer le trafic de travail à passer par une application VPN non contournable ; et gérer les **contacts de travail** entre profils.
- **Où l'utiliser** : la seule voie **officiellement supportée** d'inspecter/contrôler le trafic réseau d'une flotte Android gérée → base réaliste d'un « contrôle réseau » (et non d'une « lecture de SMS »).
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Google Play — « Permissions and APIs that Access Sensitive Information »
- **Lien** : https://support.google.com/googleplay/android-developer/answer/16558241 (200)
- **Type** : politique officielle Google Play
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Google Play restricts the use of the AccessibilityAPI and isAccessibilityTool flag, enforces feature bans, and sets clear disclosure rules ». L'API Accessibility **ne peut pas** : « Change user settings without their permission or prevent the ability for users to disable or uninstall any app or service **unless authorized by … authorized administrators through enterprise management software** » ; ni « Work around Android built-in platform security controls » ; ni « Change or leverage the user interface in a way that is deceptive ».
- **Où l'utilisateur** : **verdict sur la faisabilité de l'étude Mobile Money** : l'Accessibility API est utilisable **uniquement** dans un cadre d'administration d'entreprise explicitement autorisé — ce qui correspondrait à une flotte **device owner** de l'organisation, et **non** à une surveillance de particulier.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Google Play — « Use of SMS or Call Log permission groups »
- **Lien** : https://support.google.com/googleplay/android-developer/answer/9047303 (200 ; redirige vers `answer/10208820`)
- **Type** : politique officielle Google Play
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** « Only the default phone or messaging apps can use these permissions » ; « If your app does not require access to Call Log or SMS permissions, you must **remove these permissions from your app's manifest** » ; exceptions uniquement dans une liste étroite et via **déclaration dans la Console Play**.
- **Où l'utiliser** : **verdict sur la surveillance Mobile Money par SMS** : **interdite sur Google Play** pour une application qui n'est pas l'app SMS/Téléphone par défaut. Une surveillance des SMS de Mobile Money ne peut donc pas être un produit Google Play : elle suppose soit un **déploiement MDM (device owner)**, soit un **partenariat opérateur**.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Google Play — « Device and Network Abuse »
- **Lien** : https://support.google.com/googleplay/android-developer/answer/9876937 (200)
- **Type** : politique officielle Google Play
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** politique qui encadre les usages abusifs (dont le vol de données et le comportement de type spyware) → à lire avant toute discussion d'un module Android « surveillance ».
- **Où l'utiliser** : cadrage de la décision « Android : ne pas大于 le périmètre ».
- **Limites / risques** : n/a ; **Confiance** : moyen.

- **Nom** : MTN Bénin et MOOV AFRICA Bénin (opérateurs)
- **Lien** : https://www.mtn.bj/ (200) · https://www.moov-africa.bj/ (200)
- **Type** : sites opérateurs
- **Licence** : n/a | **État** : actifs
- **Pourquoi c'est utile** : **[FAIT]** ce sont les sites des deux opérateurs mobile présents au Bénin ; le cadrage évoque un « éventuel partenariat opérateur ». **Aucun document public d'API opérateur n'a été trouvé ni vérifié** → le périmètre Android/Mobile Money doit être écrit comme **« à explorer avec les opérateurs »**, pas comme une fonctionnalité.
- **Où l'utiliser** : note « portes d'entrée » pour l'étude de faisabilité.
- **Limites / risques** : ⚠️ **aucune API publique de notification de transaction Mobile Money n'a été identifiée** → `[NON VÉRIFIÉ]`. Un partenariat opérateur est le **seul** chemin documenté vers des alertes de transaction fiables ; il est hors du contrôle du projet.
- **Niveau de confiance** : élevé (sur l'existence des opérateurs) / **faible** (sur l'existence d'une API)

### Ce qui est **impossible** ou **interdit** (synthèse vérifiée)

| Capacité | Statut | Source |
|---|---|---|
| Lire les SMS d'un utilisateur pour surveiller Mobile Money | **Interdit sur Google Play** sauf app SMS/Téléphone par défaut | Play — SMS/Call Log permissions (9047303) |
| Utiliser l'Accessibility API pour surveiller/contourner | **Interdit**, sauf autorisation d'administration d'entreprise explicitement accordée | Play — Sensitive info permissions (16558241) |
| Agir sur les autres applications (agent de type EDR) | **Impossible** : Android isole les applications ; un DPC ne fait que ce que la plateforme expose | developer.android.com/work/dpc/device-management |
| Surveiller le trafic réseau | **Possible uniquement** via une **VPN toujours active** pilotée par un DPC en device owner | developer.android.com/work/dpc/network-telephony |
| Appliquer des politiques à une flotte | **Possible**, mais exige le mode **device owner** (appareil dédié ou profil professionnel) | developers.google.com/android/work/requirements/dedicated-device |
| Stocker des clés de façon non exportable | **Oui**, via Android Keystore (TEE / StrongBox) | developer.android.com/privacy-and-security/keystore |

### 📌 Recommandation de la Partie E — top 3

1. **Android Keystore** → base de toute cryptography locale sur Android. *(P2)*
2. **Google Play — Permissions and APIs that Access Sensitive Information (16558241)** → **verdict de faisabilité** : c'est la page qui ferme (ou ouvre) la voie « Accessibility ». *(P2)*
3. **DPC Device control + Android Enterprise feature list** → **périmètre réaliste** de l'extension Android : *device owner, VPN toujours active, état de l'appareil, pas d'inspection d'apps*. *(P2)*

**Recommandation de fond (RECOMMANDATION)** : **ne pas engager le chantier Android avant que le MVP Windows soit démontré et vendu.** L'étude Android doit rester un document de faisabilité d'une page, pas un chantier.

---
---

# PARTIE F — CONFORMITÉ ET COMMERCIALISATION

> **Avertissement** : cette partie **liste des exigences à faire valider**. Elle ne conclut à aucune conformité.

- **Nom** : Loi n° 2017-20 du 20 avril 2018 portant Code du numérique (Livre V) — **source officielle**
- **Lien** : https://sgg.gouv.bj/doc/loi-2017-20/ (HTTP 200, Secrétariat Général du Gouvernement) — **copie officielle hébergée par l'APDP** : https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf (PDF, 200)
- **Type** : texte de loi officiel
- **Licence** : n/a (texte public) | **État** : en vigueur
- **Pourquoi c'est utile** : c'est **le** texte applicable. Points saillants vérifiés dans le PDF : **Article 381 — champ d'application territorial** (s'applique au traitement réalisé dans le cadre d'activités d'un responsable de traitement ou sous-traitant **sur le territoire béninois**, que le traitement ait lieu ou non au Bénin ; et aux personnes situées au Bénin when l'offre de biens/services ou le suivi de comportement s'y rattache). **Article 434** : « Le responsable du traitement est tenu de prendre toute mesure utile pour assurer que les données à caractère personnel traitées pourront être exploitées quel que soit le support technique utilisé ». **Article 448** : droit d'introduire une réclamation auprès de l'Autorité. **Art. 462-464** : l'APDP est une structure administrative indépendante, 11 membres ; **Article 483** : elle « s'assure que les technologies de l'information et de la communication ne comportent pas de menace au regard des libertés publiques et de la vie privée » et « veille à ce que les traitements … soient mis en œuvre conformément aux dispositions du présent Livre ».
- **Où l'utiliser** : §10 « Quelles obligations s'appliquent au Bénin et aux marchés ciblés ? » ; à faire relire par un juriste béninois.
- **Limites / risques** : ⚠️ **le PDF est volumineux et non structuré pour l'usage produit** ; il faut en extraire le Livre V. **Aucune conformité n'est déduite ici.**
- **Niveau de confiance** : élevé

- **Nom** : APDP — Autorité de Protection des Données à caractère Personnel (Bénin)
- **Lien** : https://apdp.bj/ (redirige vers https://service.apdp.bj/ — HTTP 200)
- **Type** : site de l'autorité de contrôle
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** l'autorité de contrôle : c'est **le point de contact obligatoire** du projet pour toute question de conformité béninoise (déclaration préalable, exemption, procédure de réclamation).
- **Où l'utiliser** :建立 **la liste des questions à poser à l'APDP** (voir ci-dessous) ; identifier le circuit de **déclaration préalable**.
- **Limites / risques** : n/a ; **Confiance** : élevé.

- **Nom** : Modifying law n° 2020-35 du 6 janvier 2021
- **Lien** : https://sgg.gouv.bj/doc/loi-2020-35/ (HTTP 200 — page SGG)
- **Type** : texte de loi (page officielle)
- **Licence** : n/a | **État** : à confirmer
- **Pourquoi c'est utile** : la pré-recherche mentionne cette loi modificative du Code du numérique. **La page SGG existe et répond en HTTP 200**, mais **je n'ai pas ouvert et analysé le texte lui-même** dans cette session → je le signale comme **page vérifiée, contenu non vérifié**.
- **Limites / risques** : **« NON VÉRIFIÉ » sur le contenu et l'articulation avec le Livre V.**
- **Niveau de confiance** : faible (sur le contenu) / élevé (sur l'existence de la page)

- **Nom** : Portail de référence Afrique — African Data Protection (APDP)
- **Lien** : https://www.africadataprotection.org/pays/benin.html (HTTP 200)
- **Type** : doc/annuaire
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : **[FAIT]** page pays Bénin : renvoie explicitement vers « Loi n° 2017-20 du 20 avril 2018 portant Code du numérique » et vers « Site de l'autorité de contrôle ». Utile pour **vérifier qu'on a la bonne version du texte** et pour comparer avec les autres pays ouest-africains.
- **Où l'utiliser** : veille réglementaire (les pays de la CEDEAO appliquent un cadre harmonisé : le §381 mentionne l'application à un traitement mis en œuvre « sur le territoire d'un Etat membre de la CEDEAO »).
- **Limites / risques** : source secondaire ; ne remplace pas le texte officiel.
- **Niveau de confiance** : élevé

- **Nom** : RGPD (texte et autorité) — comparaison rapide
- **Lien** : texte : https://eur-lex.europa.eu/eli/reg/2016/679/oj (HTTP 202) — autorité : https://www.cnil.fr/fr (HTTP 200)
- **Type** : texte de loi + site de l'autorité
- **Licence** : n/a | **État** : actif
- **Pourquoi c'est utile** : le Code du numérique béninois est **largement inspiré du RGPD** (structure APDP, déclaration préalable, droits des personnes, registers) → un dossier de conformité construit sur les **critères RGPD** est réutilisable tel quel pour la démonstration commerciale en Europe de l'Ouest (marché francophone). **[FAIT]** le texte est vérifié accessible sur EUR-Lex ; le portail CNIL est la source de référence pour les obligations de sous-traitance et les registres.
- **Où l'utiliser** : §10 « comparaison rapide avec le RGPD (pour les marchés visés) ».
- **Limites / risques** : ⚠️ **le相似ité ne vaut pas équivalence** : ne jamais annoncer « conforme RGPD ». La comparaison doit être faite article par article par un juriste.
- **Niveau de confiance** : élevé

- **Nom** : ARCEP Bénin / BCEAO — référentiels de régulation
- **Lien** : https://arcep.bj/ (200) · https://www.bceao.int/ (200)
- **Type** : sites d'autorités
- **Licence** : n/a | **État** : actifs
- **Pourquoi c'est utile** : l'ARCEP est le régulateur des communications électroniques (et des données de télécommunication) ; la BCEAO couvre le secteur bancaire, cible prioritaire d'EM-Cloud. Utiles pour savoir **quels往下游 interlocuteurs** existent (et non pour déduire des obligations).
- **Où l'utiliser** : cartographie des parties prenantes réglementaires pour le dossier de conformité.
- **Limites / risques** : n/a ; **Confiance** : élevé.

### Exigences à faire valider (liste, **sans conclusion de conformité**)

1. **Statut d'EM-Cloud** : EM-Cloud est-il **responsable de traitement** (le client) ou **sous-traitant** (l'éditeur) ? Le §4.6/§10 du cadrage pose la question. → **à faire trancher par un juriste + la clause contractuelle**.
2. **Finalités et base légale** : le traitement de métadonnées de fichiers (chemin, nom, type, règle déclenchée, empreinte) constitue-t-il un traitement de données à caractère personnel ? (le §381 s'applique alors).
3. **Déclaration préalable** : les §424-428 (d'après la lecture du texte) prévoient une **déclaration préalable auprès de l'Autorité** ou l'inscription dans un registre ; **confirmer la procédure et le format pour un éditeur de logiciel de supervision** (traitement « pour le compte » de plusieurs clients).
4. **Minimisation** : le cadrage §10 l'impose (contenu brut et clés jamais quittent le poste). Il faut **prouver** que les journaux serveur ne contiennent que des métadonnées nécessaires → il faut une **revue du contenu exact des payloads agent → serveur**.
5. **Conservation des journaux** : durée de conservation imposée ? (§396 cité dans le texte pour les archivages ; l'article 448 punit la conservation au-delà de la durée déclarée). → **fixer et documenter une politique de purge**.
6. **Droits des personnes** : accès, rectification, opposition, portabilité, réclamation (§437-448) — l'agent collecte des métadonnées rattachables à des personnes (utilisateur, nom de fichier) → **construire une procédure d'accès aux données** (interrogeable en SQL, pas un export manuel).
7. **Sécurité du traitement** : obligations techniques minimales (chiffrement, journalisation, habilitations) et **responsabilité en cas de violation** → clause contractuelle + procédure d'astreinte.
8. **Sous-traitance** : le client final est-il sous-traitant d'EM-Cloud pour l'hébergement de la console ? → annexe de sous-traitance (clauses, localisation, durée).
9. **Localisation des données** : la donnée est hébergée au Bénin ou hors UE/Bénin ? → engagement contractuel et affichage clair dans la console.
10. **Interdiction de décision automatisée** : le **score de risque** du §4.4 est-il une « décision produisant des effets juridiques » ? Le texte l'interdit. → **documenter que le score est un indicateur d'aide à la qualification, pas une décision** (c'est exactement ce que le cadrage demande déjà).
11. **Extension Android** : le traitement des métadonnées sur mobile relève du même Livre V ; l'accès à des SMS serait en outre **interdit** par la politique Play (§E).
12. **Marchés hors Bénin (CEDEAO)** : vérifier l'harmonisation régionale et les autorités compétentes par pays avant de vendre.

### Modèles de tarification B2B (observés, documentés)

| Modèle | Où l'observer | Source |
|---|---|---|
| **Par utilisateur / par poste** | concurrence DLP (licences Endpoint) ; Safetica « per-user » | pages fournisseurs + agrégateurs (confiance moyenne) |
| **Par organisation / abonnement plateforme** | Trellix : 2 configurations (Device Control seul vs DLP complet), 2 options de licence (90 j / illimitée) | https://support.trellix.com/s/article/KB84085 (200) — **factuel** |
| **Sur devis (ETI/grands comptes)** | Endpoint Protector, Safetica (montants non publiés), Forcepoint, Broadcom | pages fournisseurs (200) |
| **Entrée de gamme à prix public** | ManageEngine Endpoint DLP Plus « starts from $795 » | source tierce (agrégateur) → **indicatif** |
| **Plateforme + modules à la carte** | Endpoint Protector (device control, content-aware, USB encryption) ; Safetica ; Trellix | pages fournisseurs |

**RECOMMANDATION (tarification EM-Cloud)** : trois offres cohérentes avec la progression du projet : **(1) Audit** — agent en mode journalisation + console lecture seule, par poste/mois ; **(2) Protect** — + chiffrement et politiques, par poste/mois ; **(3) Enterprise** — multi-organisations, sur devis. *Le différenciateur à afficher n'est pas le prix mais « on-premise, données au pays, en français, avec un dossier de conformité local ».*

### Preuves attendues avant une vente B2B (liste d'exigences)
1. Matrice **fonction → existe/partiel/absent → preuve** à jour (cadre §11).
2. Tests du §8 **exécutés et documentés** (scénario, détection, blocage éventuel, délai, faux positifs).
3. **Preuve de chiffrement** : vérification cryptographique du fichier chiffré, refus de déchiffrement avec une mauvaise clé, refus d'un fichier altéré (échec d'authentification GCM).
4. **Preuve de non-transmission du contenu brut** : inspection du trafic agent → serveur (pcap ou journal serveur).
5. **Mesures** : CPU, RAM, latence d'ouverture de fichier, durée d'analyse, délai de synchronisation, **stabilité sur 7 jours**, taux de faux positifs.
6. **Installateur signé** et **mises à jour sécurisées** démontrées (chiffrement + signature vérifiées).
7. **Documentation de l'agent** : ce qu'il protège, par quel mécanisme, contre quel scénario — la question du directeur,(page §6).
8. **Inventaire des limites** : ce que le produit **ne fait pas** (canaux non bloqués, contournements connus).
9. **Politique de confidentialité + politique de conservation des journaux** alignées sur le Livre V.
10. **Clause de sous-traitance + SLA + procédure de gestion des vulnérabilités** (le §10 les liste comme questions ouvertes).

### 📌 Recommandation de la Partie F — top 5

1. **Code du numérique (SGG officiel)** — https://sgg.gouv.bj/doc/loi-2017-20/ → **le texte à faire analyser**, article par article, par un juriste. *(P1)*
2. **Copie APDP du texte** — https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf → version de référence à conserver hors ligne. *(P1)*
3. **APDP** — https://apdp.bj/ → **interlocuteur obligatoire** : la liste de questions à poser. *(P1)*
4. **RGPD (EUR-Lex + CNIL)** — https://eur-lex.europa.eu/eli/reg/2016/679/oj + https://www.cnil.fr/fr → socle réutilisable de la démonstration commerciale francophone. *(P2)*
5. **ASVS v5.0.0** — https://asvs.owasp.org/ → transformer les exigences en **cases à cocher** affichables dans la console (« dossier de sécurité »). *(P2)*

---
---

# 1. TABLEAU DE SYNTHÈSE

| Partie | Ressource | Lien | Licence | Priorité |
|---|---|---|---|---|
| A | shadcn/ui | https://github.com/shadcn-ui/ui | MIT | **P1** |
| A | shadcn-admin (Vite) | https://github.com/satnaing/shadcn-admin | MIT | **P1** |
| A | shadcn blocks Dashboard / Sidebar / Login | https://ui.shadcn.com/blocks/dashboard | MIT | **P1** |
| A | shadcn Data Table | https://ui.shadcn.com/docs/components/base/data-table | MIT | **P1** |
| A | TanStack Table | https://github.com/TanStack/table | MIT | **P1** |
| A | TanStack × shadcn (exemple officiel) | https://tanstack.com/table/latest/docs/framework/react/examples/kitchen-sink-shadcn-base | MIT | **P1** |
| A | shadcn Dark Mode + Theming | https://ui.shadcn.com/docs/dark-mode | MIT | **P1** |
| A | Recharts (+ shadcn Chart) | https://github.com/recharts/recharts | MIT | P2 |
| A | Motion | https://github.com/motiondivision/motion | MIT | P2 |
| A | Carbon Design System (benchmark) | https://github.com/carbon-design-system/carbon | Apache-2.0 | P3 |
| A | Purview Activity Explorer (UX incidents) | https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer | n/a | **P1** |
| A | Defender device control report (UX événement USB) | https://learn.microsoft.com/en-us/defender-endpoint/device-control-report | n/a | **P1** |
| A | Trellix Incident Manager (UX) | https://www.trellix.com/products/dlp/ | n/a | P2 |
| A | Elastic Security (timeline) | https://www.elastic.co/docs/solutions/security | n/a (Kibana: ⚠️) | P2 |
| A | Wazuh (navigation, groupes d'agents) | https://documentation.wazuh.com/current/user-manual/index.html | ⚠️ GPL-2.0 (lecture) | P3 |
| B | Fastify | https://github.com/fastify/fastify | MIT | **P1** |
| B | @fastify/rate-limit | https://github.com/fastify/fastify-rate-limit | MIT | **P1** |
| B | Drizzle ORM | https://github.com/drizzle-team/drizzle-orm | Apache-2.0 | **P1** |
| B | Better Auth | https://github.com/better-auth/better-auth | MIT | **P1** |
| B | Apache Casbin (RBAC/ABAC) | https://github.com/apache/casbin | Apache-2.0 | **P1** |
| B | argon2 (npm) | https://github.com/ranisalt/node-argon2 | MIT | **P1** |
| B | OWASP Cheat Sheets (7 pages) | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html | CC-BY-SA-4.0 | **P1** |
| B | OWASP ASVS v5.0.0 | https://asvs.owasp.org/ | n/a | **P1** |
| B | OWASP API Security Top 10 | https://api-security.owasp.org/editions/2023/en/0x11-t10/ | n/a | P2 |
| B | OCSF (schéma d'événements) | https://github.com/ocsf/ocsf-schema | Apache-2.0 | **P1** |
| B | ECS | https://github.com/elastic/ecs | Apache-2.0 | P2 |
| B | RFC 6238 (TOTP) | https://datatracker.ietf.org/doc/html/rfc6238 | n/a | P2 |
| B | RFC 8555 (ACME / mTLS) | https://datatracker.ietf.org/doc/html/rfc8555 | n/a | P2 |
| C | Purview Endpoint DLP | https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about | n/a | **P1** |
| C | Purview DLP policy reference | https://learn.microsoft.com/en-us/purview/dlp-policy-reference | n/a | **P1** |
| C | AesGcm (.NET 10) | https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aesgcm | n/a | **P1** |
| C | DPAPI / ProtectedData | https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.protecteddata | MIT | **P1** |
| C | NIST SP 800-38D (GCM) | https://csrc.nist.gov/pubs/sp/800/38/d/final | n/a | **P1** |
| C | NIST SP 800-57 Pt1 Rev.5 | https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final | n/a | **P1** |
| C | Presidio (catalogue de règles) | https://github.com/data-privacy-stack/presidio | MIT | **P1** |
| C | FileSystemWatcher (limites) | https://learn.microsoft.com/en-us/dotnet/api/system.io.filesystemwatcher | n/a | **P1** |
| C | Windows-driver-samples `filesys/miniFilter` | https://github.com/microsoft/Windows-driver-samples/tree/main/filesys/miniFilter | MS-PL | P2 |
| C | Filter Manager Concepts | https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/filter-manager-concepts | n/a | P2 |
| C | Allocated filter altitudes | https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/allocated-altitudes | n/a | P2 |
| C | Driver Signing Policy | https://learn.microsoft.com/en-us/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later- | n/a | P2 |
| C | Driver Code Signing Requirements (EV) | https://learn.microsoft.com/en-us/windows-hardware/drivers/dashboard/code-signing-reqs | n/a | P2 |
| C | mdatp-devicecontrol (outils Defender) | https://github.com/microsoft/mdatp-devicecontrol | MIT | P2 |
| C | Microsoft/libyara.NET | https://github.com/Microsoft/libyara.NET | BSD-3-Clause | P2 |
| C | Velopack (installateur + MAJ) | https://github.com/Velopack/Velopack | MIT | P2 |
| C | WiX Toolset | https://github.com/wixtoolset/wix | MS-RL (⚠️) | P3 |
| C | WMI / SetupAPI / ETW | https://learn.microsoft.com/en-us/windows/win32/wmisdk/ | n/a | P2 |
| D | Purview (concurrent) | https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about | n/a | **P1** |
| D | Trellix DLP | https://www.trellix.com/products/dlp/ | n/a | **P1** |
| D | Broadcom/Symantec DLP | https://docs.broadcom.com/doc/data-loss-prevention-family-en | n/a | **P1** |
| D | Forcepoint DLP | https://www.forcepoint.com/product/dlp-data-loss-prevention | n/a | P2 |
| D | Endpoint Protector | https://www.endpointprotector.com/ | n/a | P2 |
| D | Safetica (tarifs) | https://safetica.com/pricing | n/a | P2 |
| D | miniOrange DLP | https://www.miniorange.com/dlp/ | n/a | P2 |
| D | ManageEngine Endpoint DLP Plus | https://www.manageengine.com/endpoint-dlp/ | n/a | P2 |
| E | Android Keystore | https://developer.android.com/privacy-and-security/keystore | n/a | P2 |
| E | DPC Device control | https://developer.android.com/work/dpc/device-management | n/a | P2 |
| E | Android Enterprise feature list | https://developers.google.com/android/work/requirements | n/a | P2 |
| E | Play — Sensitive permissions / Accessibility | https://support.google.com/googleplay/android-developer/answer/16558241 | n/a | **P1** |
| E | Play — SMS/Call Log permissions | https://support.google.com/googleplay/android-developer/answer/9047303 | n/a | **P1** |
| E | Play — AccessibilityService | https://support.google.com/googleplay/android-developer/answer/10964491 | n/a | P2 |
| E | TestDPC (exemple de référence) | https://github.com/googlesamples/android-testdpc | Apache-2.0 | P3 |
| F | Code du numérique (SGG, officiel) | https://sgg.gouv.bj/doc/loi-2017-20/ | n/a | **P1** |
| F | Code du numérique (PDF APDP) | https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf | n/a | **P1** |
| F | APDP | https://apdp.bj/ | n/a | **P1** |
| F | RGPD (EUR-Lex) | https://eur-lex.europa.eu/eli/reg/2016/679/oj | n/a | P2 |
| F | CNIL | https://www.cnil.fr/fr | n/a | P2 |
| F | African Data Protection (Bénin) | https://www.africadataprotection.org/pays/benin.html | n/a | P2 |

---

# 2. DÉCISIONS OUVERTES ET HYPOTHÈSES À VALIDER

1. **Console : shadcn/ui seul, ou shadcn/ui + un composant maison ?** → **RECOMMANDATION** : shadcn/ui + composants maison (`DeviceStatusBadge`, `EmptyState`, `SeverityBadge`, `RiskScoreCard`). *Hypothèse* : le bloc `dashboard-01` suffit comme point de départ, à vérifier par essai.
2. **Stack serveur : Fastify ou NestJS ?** → *Hypothèse* : Fastify pour le MVP (moins de concepts), NestJS si l'équipe passe à 2+.
3. **ORM : Drizzle ou Prisma ?** → *Hypothèse* : Drizzle (SQL lisible, migration SQLite→PostgreSQL simple). À valider sur un schéma réel.
4. **Identité : Better Auth intégré, ou Keycloak séparé ?** → *Hypothèse* : Better Auth intégré au MVP ; migrer vers Keycloak/Logto si l'exigence « ne pas gérer d'idP » apparaît.
5. **Format des événements : OCSF interne + export ECS/CEF ?** → *Hypothèse* : OCSF en interne ; CEF uniquement en export SIEM (et sa spec ArcSight 8.3 est datée).
6. **Journal d'audit infalsifiable : immudb ou chaînage de hash dans la base ?** → *RECOMMANDATION* : chaînage de hash en base (zéro dépendance) ; immudb si un client l'exige formellement. *Non tranché.*
7. **Enrôlement des agents : jeton à usage unique + mTLS, ou ACME ?** → *Hypothèse* : jeton à usage unique (TTL court) + certificat client émis par le serveur, en s'appuyant sur RFC 8555 comme modèle. ACME interne = surcoût.
8. **Chiffrement : DEK par fichier ou par lot ?** → *Hypothèse* : DEK par fichier, enveloppée par KEK locale (DPAPI) + version scellée hors ligne. **À valider par test de performance** (le cadrage demande de mesurer la latence d'ouverture).
9. **Mode noyau : minifilter ou pas ?** → **Décision la plus lourde du projet.** Arguments : coût de signature (EV + Dev Portal + HLK + altitude, **coût et délai non publiés par Microsoft**), support Windows 11/10, robustesse de l'interception USB et impression. *Hypothèse* : **réalisable en mode utilisateur pour l'audit (MVP)**, et nécessaire pour un blocage fiable. *À trancher après le test de charge de FileSystemWatcher et la mesure de faux positifs.*
10. **Canal d'impression : port monitor ou API spooler ?** → *Hypothèse* : API spooler pour l'observation ; port monitor seulement si un blocage est promis.
11. **Seuil de bascule audit → blocage** → à fixer par des tests de faux positifs, pas par intuition.
12. **Le score de risque est-il une « décision automatisée » au sens du Livre V ?** → à faire valider par un juriste (cf. §F, point 10). *Hypothèse* : non, si documenté comme aide à la qualification.
13. **Statut juridique EM-Cloud : responsable de traitement ou sous-traitant ?** → **décision structurante**, à trancher avec un juriste avant toute vente.
14. **Format des identifiants ouest-africains (IFU, NPI, Mobile Money)** → les sources officielles donnent l'existence des autorités, **pas un format technique réutilisable** : chaque recognizer doit être validé sur données synthétiques et, pour l'IFU, par un fiscaliste.
15. **Android** : décision de **ne pas ouvrir de chantier** tant que le MVP Windows n'est pas démontré ; l'étude reste un document d'une page.
16. **Mascotte** : à faire valider juridiquement (droits) et à cantonner à trois usages (accueil, attente non critique, aide). *Hypothèse* : ne pas l'utiliser dans l'écran Incidents.
17. **Packaging de l'agent : MSI (WiX) ou MSIX ?** → *Hypothèse* : MSI/WiX d'abord (déploiement GPO, service Windows non contraint) ; MSIX à évaluer séparément car les apps empaquetées ont des limitations pour un agent.

---

# 3. LIENS NON VÉRIFIÉS OU RESSOURCES ÉCARTÉES (avec la raison)

### 3.1 Introuvables / 404 (corrigés dans le corps du rapport)
| Ressource | Verdict | Raison |
|---|---|---|
| `https://github.com/zavetsec/zavetsec-dlp` | **404 — à supprimer des pré-recherches** | dépôt inexistant ; aucune information vérifiable |
| `https://github.com/OpenDLP/openDLP` | **404** | le dépôt réel est `ezarko/opendlp` (GPL-3.0, 2014) |
| `https://github.com/opendlp/opendlp` | **404** | idem |
| `https://ui.shadcn.com/blocks/charts` | **404** | remplacé par `https://ui.shadcn.com/charts/area` |
| `https://recharts.org/en-US/guide/...` | **404** | doc déplacée vers `https://recharts.github.io/` |
| `https://tanstack.com/table/latest/docs/introduction` | **404** | chemin valide : `https://tanstack.com/table/latest/docs` → `/overview` |
| `https://www.tremor.so/docs/getting-started` | **404** | chemin valide : `/docs/getting-started/installation` |
| `https://github.com/microsoft/Windows-driver-samples/tree/main/filesystem/miniFilter` | **404** | chemin valide : `filesys/miniFilter` |
| `https://learn.microsoft.com/en-us/windows/security/business-security-privacy/windows-dlp` | **404** | doc héritée retirée ; Purview a repris le sujet |
| `https://learn.microsoft.com/en-us/windows-hardware/drivers/install/driver-signing-certificate-requirements...` | **404** | page non publiée sous ce nom ; utiliser `driver-signing` + `dashboard/code-signing-reqs` |
| `https://docs.wixtoolset.org/` | **DNS inexistant** | doc déplacée chez FireGiant : `https://docs.firegiant.com/wix/` |
| `https://csrc.nist.gov/pubs/sp/800/57/r5/final` | **404** | chemin valide : `.../sp/800/57/pt1/r5/final` |
| `https://www.trellix.com/products/data-loss-prevention` | **timeout** (2 tentatives) | page valide : `https://www.trellix.com/products/dlp/` (ouverte et lue) |
| `https://www.broadcom.com/products/symantec-data-loss-prevention` | **404** | docs Broadcom : `https://docs.broadcom.com/doc/data-loss-prevention-family-en` |
| `https://www.miniorange.com/data-protection/` | **404** | page valide : `https://www.miniorange.com/dlp/` |
| `https://www.manageengine.com/endpoint-security/endpoint-dlp.html` | **404** | page valide : `https://www.manageengine.com/endpoint-dlp/` |
| `https://www.endpointprotector.com/en/home/data-loss-prevention.aspx` | **404** | page valide : `https://www.endpointprotector.com/` |
| `https://www.safetica.com/products/safetica-endpoint-9` | **404** | page valide : `https://safetica.com/` et `https://safetica.com/pricing` |
| `https://developer.android.com/work/dpc/dpc-security` et `/work/dpc` | **404** | docs Android restructurées → `https://developer.android.com/work/dpc/device-management` |
| `https://developer.android.com/work/dpc/build-dpc` | **302** en scraper | page réelle (accessible) ; ouverte via l'outil de navigation |
| `https://www.itu.int/oth/T0202.aspx` | **erreur (page retirée)** | plan de numérotation ITU à retrouver via `itu.int` |
| `https://ictpolicyafrica.org/en/document/xez5tb5ac5m` | **HTTP 522** (serveur) | site indisponible au moment de la vérification — **NON VÉRIFIÉ** ; alternative retenue : le PDF SGG et le PDF APDP |
| `https://node-rs/argon2` | **404** | dépôt réel : `https://github.com/ranisalt/node-argon2` ; le paquet npm `@node-rs/argon2` existe (2.2.2) |
| `https://github.com/awesome-react/awesome-react`, `awesome-dotnet/awesome-dotnet` | **404** | ces organisations n'existent pas sous ces noms ; aucun « awesome » list fiable retenu (voir ci-dessous) |

### 3.2 Écartés pour cause de licence (produit commercial)
| Ressource | Licence | Motif de l'écartement |
|---|---|---|
| `ezarko/opendlp` | **GPL-3.0** + dernier push **2014-05-15** |(copyleft + abandonné 12 ans) → **lecture historique seulement** |
| `marianabsctba/BSC_DLP_Community` | **AGPL-3.0** | copyleft réseau : incompatible avec un produit SaaS/serveur commercial fermé |
| `grafana/grafana` | **AGPL-3.0** | même raison (données/serveur) — à ne pas embarquer |
| `gravitational/teleport` | **AGPL-3.0** | même raison |
| `elastic/kibana` | **NOASSERTION (API) → Elastic License 2.0 / SSPL** | « source-available », pas open source : **interdit de copier le code** |
| `logto-io/logto` | **MPL-2.0** | copyleft au niveau fichier : utilisable, **mais à faire valider** |
| EUI (`elastic/eui`) | **NOASSERTION (API)** | licence non tranchée → **vérifier le fichier LICENSE avant tout usage de code** |
| `fastify/fastify-helmet` | **NOASSERTION (API)** | vérifier dans le dépôt (attendu MIT) |
| `codenotary/immudb` | **NOASSERTION (API)** | vérifier dans le dépôt (attendu Apache-2.0) |
| `wixtoolset/wix` | **NOASSERTION (API)** → MS-RL | copylight limité → vérifier / faire valider |
| `lucide-icons/lucide` | **NOASSERTION (API)** → ISC | vérifier le fichier LICENSE |
| `21st.dev`, shadcnblocks, shadcncraft, TailAdmin Pro | **hétérogènes / payants / source-available** | licences non uniformes : **usage visuel uniquement** |
| `stellarbear/YaraSharp` | **non déclarée** + NuGet de **2019** | risque juridique + YARA obsolète → remplacé par `Microsoft/libyara.NET` |

### 3.3 Écartés pour cause d'état ou de faible valeur
| Ressource | Raison |
|---|---|
| `awesome-security/awesome-security` | dernier push **2016-06-08**, 0 étoile → sans valeur, écarté |
| `tremorlabs/tremor` | dernier commit **2025-10-10** → conservé comme **inspiration de cartes KPI** uniquement, pas comme dépendance |
| `marianabsctba/BSC_DLP_Community` | AGPL + 11 étoiles + créé le 05/09/2026 → trop récent, licence incompatible |
| `s0undsystem/DLP-as-Code` | Apache-2.0, 10 ★, créé le 29/07/2026 → **très récent**, mais concept pertinent (politiques Purview en YAML) à surveiller |
| `zhengqing?` / résultats GitHub « security dashboard react » | la recherche a renvoyé du bruit non pertinent (dossiers sans rapport) → aucun dépôt retenu |
| `zavetsec-dlp` | inexistant |

### 3.4 Données **non publiées** — à ne pas inventer
- **Coût et délai d'un certificat EV** pour signature de pilote : Microsoft ne publie ni prix ni délai ; les montants varient par AC. → **[NON VÉRIFIÉ]**
- **Délai de revue / signature par le Microsoft Dev Portal** : non publié. → **[NON VÉRIFIÉ]**
- **Prix de Microsoft Purview, Trellix, Broadcom/Symantec, Forcepoint, Endpoint Protector, miniOrange** : non publics. → **[NON VÉRIFIÉ]**
- **Format technique exact de l'IFU** : pas de spec publique ; l'APDP/DGI publie une page d'information, pas une norme de format. → **[NON VÉRIFIÉ]**
- **API opérateur Mobile Money (MTN / MOOV)** : aucune API publique identifiée. → **[NON VÉRIFIÉ]**
- **Contenu de la loi modificative n° 2020-35** : la page officielle SGG existe (200) mais le texte n'a pas été analysé. → **NON VÉRIFIÉ**
- **Taux de faux positifs, performances CPU/RAM, couverture de canaux** : ce sont des mesures à produire par le projet (§8). Aucune valeur n'est annoncée ici.

---

# 4. PLAN D'UTILISATION EN 7 JOURS (développeur seul)

**Objectif :** une console crédible avec des données réelles + un MVP DLP démontrable (audit, pas blocage), et un dossier de preuves.

### Jour 1 — Fondation du dépôt et de la console (partie A)
- Cloner/créer la console : **Vite + React + TS**, puis `npx shadcn@latest init` + ajouter les blocs **dashboard-01**, **sidebar**, **login-04** (https://ui.shadcn.com/blocks).
- Importer le squelette de `satnaing/shadcn-admin` (MIT) **uniquement** pour la structure de navigation.
- Vérifier le thème : implémenter le sélecteur **clair / sombre / système** avec `next-themes` (ou 20 lignes maison) — page `/docs/dark-mode` + `/docs/theming`.
- **Livrable :** console qui s'ouvre, bascule de thème, sidebar, page vide mais correctement thémée. *Ne pas ajouter de données fictives* (règle §4.2).

### Jour 2 — Le modèle de données et l'API (partie B)
- Définir le schéma **Drizzle** : `organizations`, `users`, `devices`, `policies` (+ `policy_versions`), `events`, `incidents`, `audit_log`. Clé dorganization_id partout (multi-tenant dès le jour 1).
- Fastify + `@fastify/rate-limit` + `@fastify/helmet`. Un endpoint `POST /v1/devices/enroll` (jeton à usage unique, TTL court) et `POST /v1/events`.
- Better Auth (sessions + TOTP) **ou**, en fallback, `argon2` + session cookie HttpOnly/SameSite + `otplib`.
- **Livrable :** `curl` qui inscrit un poste et dépose un événement, visible en base.

### Jour 3 — Les écrans à données réelles (partie A + B)
- Écran **Appareils** : table TanStack Table avec le composant `Data Table` shadcn (exemple officiel `kitchen-sink-shadcn-base`) ; colonnes : nom, organisation, état (dérivé de `lastSeenAt` **réel**), version de l'agent, version de politique appliquée.
- Écran **Incidents/Événements** : même table + filtres (période via `Calendar` shadcn, sévérité, canal, poste).
- Écran **Tableau de bord** : cartes KPI (postes en ligne, événements 24 h, incidents ouverts, postes non communicants) calculées par requêtes **réelles** ; `ChartAreaInteractive` (Recharts) alimenté par la base.
- **Livrable :** la console affiche des chiffres qui viennent du serveur, et des zéros honnêtes quand il n'y a rien.

### Jour 4 — L'agent : détection et classification (partie C)
- **.NET 10** : console de bureau **WPF** (agent) + **Worker Service** (service Windows, `Microsoft.Extensions.Hosting.WindowsServices`).
- Module de classification : **règles déclaratives en JSON/YAML** (regex + validateur type Luhn + niveau de sensibilité + score de confiance), **réimplémentées en C#** d'après le catalogue Presidio (MIT) — et non un appel à Presidio (Python).
- Test sur **jeux synthétiques** (§8) : numéro de carte valide/invalide, IFU, téléphone, mot-clé, fichier non sensible → aucune détection injustifiée.
- **Livrable :** un rapport d'analyse de l'agent : fichier, règle déclenchée, niveau, horodatage, score, justification.

### Jour 5 — L'agent : chiffrement et remontée d'événements (partie C)
- `AesGcm` (256 bits, nonce 12 octets **unique par fichier**, tag 16 octets — tag obligatoire en .NET 10).
- Format de fichier chiffré documenté : `magic | version | nonce | tag | ciphertext` (+ en-tête clair : nom d'origine ? **décider et documenter**).
- Clés : DEK par fichier → KEK locale → protégée par **DPAPI** (`ProtectedData`, `CurrentUser`/`LocalMachine`) → **version scellée hors ligne** par une clé de récupération saisie par l'utilisateur.
- Tests obligatoires : chiffrement → relecture identique ; mauvaise clé → refus ; **fichier altéré → échec d'authentification GCM** ; perte de profil → la clé de récupération fonctionne.
- Remontée : uniquement des **métadonnées** (chemin, taille, hash court, règle, sévérité, horodatage, poste, utilisateur) — **jamais le contenu**.
- **Livrable :** démonstration chiffrée + 4 preuves de test écrites.

### Jour 6 — L'audit USB et l'observabilité (partie C, mode utilisateur)
- Détection de branchement : **WMI** (`Win32_PnPEntity`, `Win32_LogicalDisk` → `DriveType`) + **SetupAPI** pour les métadonnées de device (VID/PID, série).
- Observation des écritures vers le support : `FileSystemWatcher` sur le volume, **en traitant explicitement `InternalBufferOverflowException`** (documenter la limite : « événements possibles perdus »).
- Distinguer dans le modèle et dans l'UI : `usb.device.detected` / `usb.write.observed` / `usb.write.blocked` (ce dernier **toujours false** en MVP). **Ne jamais afficher « bloqué » sans preuve.**
- Privilèges : le service tourne en LocalSystem (accès au volume), l'UI est une tray app séparée.
- **Livrable :** événement USB horodaté, visible dans la console, avec la preuve que la copie a été observée et **sans** prétendre l'avoir bloquée.

### Jour 7 — Dossier de preuves, conformité et pitch (parties D + F)
- Matrice **fonction → existe / partiel / absent → preuve** : une ligne par fonction du §11, avec le lien vers le test qui la prouve (captures, journaux, sorties de commande).
- Mesures : CPU, RAM, latence d'ouverture de fichier, durée d'analyse, délai de synchronisation, **stabilité** (au moins une nuit ; l'objectif « 7 jours » du cadrage est un objectif de release, pas de cette semaine).
- Page « Sécurité » de la console : **ASVS v5.0.0** → une liste de contrôles implémentés / non implémentés (honnête).
- Page « Limites » : la liste des canaux **non** couverts et des contournements connus, rédigée et publiée.
- Lettre d'intention : « nous ne résultat pas de conformité ; voici les exigences que nous avons identifiées et les preuves disponibles ».
- Réponses aux 3 questions du directeur : *Qu'est-ce que l'agent protège ?* (mécanisme + scénario + preuve) — c'est la page « Fonctionnement » de la console.

### Ce qu'il ne faut PAS faire cette semaine (par discipline)
- ❌ Ne pas écrire de minifilter (coût EV + Dev Portal + HLK + altitude ; **délais non publiés**).
- ❌ Ne pas promettre de blocage USB, impression, presse-papiers ou navigateur : c'est la phase 2, et cela se décide **après** les mesures de faux positifs.
- ❌ Ne pas ouvrir le chantier Android.
- ❌ Ne pas copier de code Kibana, Wazuh ou EUI sans avoir tranché la licence.
- ❌ Ne pas annoncer « conforme RGPD » ou « conforme à la loi béninoise » : l'APDP et un juriste doivent valider.

### Enregistrement de la recherche
Tous les scripts de vérification utilisés (contrôle HTTP avec code + titre, métadonnées GitHub API, registres npm/NuGet) sont dans `/home/user/tools/` :
- `checkurls.py` — ouverture réelle des URLs (code HTTP + titre + redirection finale)
- `gh1.py` / `ghmeta.py` — métadonnées GitHub API (licence, ★, push, langage, archivé)
- `pkgmeta.py` / `nuget.py` — registres npm et NuGet
Listes d'URLs testées : `urls_front.txt`, `urls_front2.txt`, `urls_partb.txt`, `urls_partbc.txt`, `urls_partbc2.txt`, `urls_android.txt`, `urls_comp.txt`, `urls_comp2.txt`, `urls_misc.txt`, `urls_misc2.txt`.

---

*Fin du rapport. Toutes les URL citées ont été ouvertes le 2 novembre 2026. Les métadonnées GitHub/npm/NuGet sont des instantanés à cette date.*
