# 0001 — Un dossier par feature, des couches communes à plat

Inspiré de l'ADR 0001 du projet Ovation, adapté : pas de base de données, contenu MDX, i18n.

**Contexte.** Le code d'un même domaine était réparti entre `components/home/`, `src/lib/<entité>/` et
`src/data/`, avec un second `lib/` à la racine. `components/home/` mélangeait quatre domaines et aucune
frontière n'était vérifiée.

**Décision.** Un domaine = un dossier `features/<f>/` (components/, models/, server/). Une feature n'en
importe jamais une autre ; personne n'importe depuis `app/`, qui compose. Les couches communes sont à plat
à la racine et `src/` disparaît. Le code naît dans sa feature et remonte quand une **2e** feature en a besoin.
`data/` et `content/` restent centralisés, contrairement à Ovation : l'auteur les édite, pas le développeur.

**Conséquences.** Les frontières sont des erreurs de lint (`no-restricted-imports`), voir ADR 0002.
Les tests restent dans `tests/`.
