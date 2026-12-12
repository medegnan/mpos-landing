# mpos-landing — Mémoire du dépôt

Landing officielle de MPOS (MEDEGNAN Professional Operating System), servie sur `mpos.medegnan.com` depuis Vercel.

## Document faisant foi

- **MC-MPOS-LANDING-V2** (adopté le 21/11/2026) — spec complète de la landing, ordre des sections, style et messages.
- **MC-MPOS-CAS-ECOLE-LANDING-V1** (adopté le 12/12/2026) — texte des deux cas d'école publiés dans la section Preuve.
- **Doctrine 3 couches** (22/11/2026, inscrite dans `/areas/mpos.md` du Portail) — méthodologie publique, moteurs privés, plateforme louée.

Toute évolution du code se lit d'abord contre ces documents, pas contre l'état du code.

## Charte MDDS (non négociable)

- Navy : `#0D2137` (var `--color-mc-navy`)
- Or : `#C9A84C` (var `--color-mc-or`), or foncé `#A68A3B`, or clair `#E5C979`
- Typographie des titres : **Source Serif 4** (var `--font-mc-titre`)
- Chiffres (Apple Wallet) : **SF Pro Display** (var `--font-mc-chiffre`)
- Corps : police système (`--font-mc-ui`)

Les variables CSS sont déclarées dans `src/app/globals.css` sous `@theme`. Ne jamais rebricoler ces couleurs à la main dans un composant.

## Règles permanentes, héritées du Portail

1. **Rien de vide** (règle 21/11/2026) — chaque emplacement porte une vraie donnée du cabinet ou un élément propre généré ; aucun placeholder, aucun « 0 », aucun « à compléter ».
2. **Pas de « FCFA » en dur côté UI** (règle m2) — les montants sont en texte simple, l'unité est portée par le contexte et la typographie Apple Wallet.
3. **Règle de versioning** — la comparaison entre documents se fait sur le contenu, pas sur le nom. Ne jamais altérer un cas d'école adopté.
4. **Aucune donnée inventée** — tout chiffre doit être traçable à un dossier interne du cabinet.
5. **Adresse de commit** : `chieckjabou-del` (sous peine de BLOCKED Vercel — G125).

## Stack

- Next.js 15 (React 19)
- Tailwind CSS v4 (zero-config PostCSS)
- Déploiement Vercel : projet `medegnan-mpos-landing` (`prj_yWRq9HqxvDnnSSGRRUDbFkQeVPVE`), team `chieckjabou-dels-projects`
- Domaine : `mpos.medegnan.com`

## Source du code

Le projet Vercel a été créé d'abord en upload CLI, puis récupéré et repoussé via ce repo le 12/12/2026 (chantier G361). Désormais toute modification passe par ce repo : `main` → déploiement production automatique.

## Section Preuve

Composant : `src/app/components/sections/Preuve.tsx`. Position : entre `CommentCaMarche` (section 3) et `Formules` (section 5) dans `src/app/page.tsx`. Contenu fidèle à MC-MPOS-CAS-ECOLE-LANDING-V1, sans altération.
