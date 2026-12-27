# 0002 — Oxlint, oxfmt, hk et commitlint à la place d'ESLint

**Contexte.** Même outillage que next-starter et Ovation, pour ne pas entretenir deux configurations.

**Décision.** Retrait d'`eslint` et `eslint-config-next` ; ajout d'`oxlint`, `oxfmt` et commitlint. hk (binaire
Homebrew, pas une dépendance npm) lance les hooks : format et lint au commit, message conventionnel,
typecheck et tests avant le push. `package.json` passe en `"type": "module"`.

**Conséquences.** Trois règles jsx-a11y sont coupées globalement et trois par fichier, avec leur raison dans
`oxlint.config.ts`. Sans hk installé, `bun install` passe mais les hooks ne tournent pas.
