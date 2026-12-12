# Mercure Campus

Application de gestion administrative, pédagogique et financière de l’Université Mercure International (UMI).

## Installation et vérifications

Utiliser Git, Node.js 24 et npm 11. Avec nvm, exécuter `nvm install` à la racine du dépôt pour utiliser la version indiquée dans `.nvmrc`.

Dans le dépôt Git, lancer les commandes suivantes depuis la racine.

```sh
npm ci
npm run check
```

`npm ci` installe les versions du fichier `package-lock.json`. Le cache npm local se trouve dans `.npm-cache/`.
`npm run check` exécute ESLint, la vérification du formatage par Prettier, les tests Node.js et la compilation de l’interface.
Les tests vérifient les formats de date et de nombre en français et en anglais, ainsi que les exclusions Git.

Pour exécuter les tests seuls, utiliser `npm test`. Pour appliquer le formatage, utiliser `npm run format`.

### Données locales

- Garder les secrets dans des fichiers `.env` locaux. Un fichier `.env.example` doit uniquement contenir des exemples sans mot de passe ni jeton réel.
- Réserver les dossiers ignorés `uploads/`, `private-data/` et `backups/` aux fichiers locaux. Utiliser uniquement des données fictives pour les tests.
- Les exclusions Git limitent les ajouts accidentels. Elles ne garantissent ni la confidentialité ni le contrôle des accès.

## Étape 2 — Accueil React

Le projet React se trouve dans `apps/web`. Toutes les commandes ci-dessous se lancent depuis la racine du dépôt.

| Commande           | Utilisation                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `npm run dev`      | Lancer Vite en développement et ouvrir l’adresse locale indiquée dans le terminal.                  |
| `npm run build`    | Compiler le site statique dans `apps/web/dist/`.                                                    |
| `npm run preview`  | Servir la dernière compilation en local.                                                            |
| `npm run test:web` | Recompiler et tester l’interface dans Chromium avec Playwright. Le port local 4173 doit être libre. |

Les tests utilisent Chromium dans `/usr/bin/chromium` s’il est disponible. Sinon, installer le navigateur de Playwright avec `npx playwright install chromium` ou indiquer le chemin de son exécutable dans `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

### Parcours à vérifier

1. Ouvrir la page d’accueil sur ordinateur ou téléphone. Les trois fiches présentent les services prévus. Elles ne donnent accès à aucune donnée universitaire.
2. Ouvrir une fiche, puis la fermer avec le bouton de fermeture ou la touche Échap. Le focus revient au bouton d’origine.
3. Changer la langue avec le menu du globe et vérifier les fiches ainsi que le centre d’aide. Le français est la langue par défaut. Si le navigateur le permet, la préférence est conservée localement sous la clé `mercure.language`.

Les textes se trouvent dans `apps/web/src/messages.js`. Le bandeau de démonstration (`apps/web/src/campus.webp`) est une adaptation générée par IA de la photo de groupe. Certains visages diffèrent de l’original. Remplacer cette maquette par le fichier photographique original avant toute publication. Le logo SVG est une adaptation du visuel fourni par l’UMI. Les images et la police Manrope sont servies avec le site.

## Validation des étapes

Suivre l’ordre de la section 18 du cahier des charges. Après chaque étape, présenter les modifications et les résultats des vérifications, puis attendre la validation explicite du responsable du projet.

L’étape 1 (environnement) est validée. Après validation de l’étape 2 (React), la configuration du serveur Express et l’installation de PostgreSQL feront chacune l’objet d’une validation distincte. La connexion aux comptes est prévue à l’étape 6.

Deux précisions s’appliquent aux prochaines étapes.

- **Langues** — Tous les utilisateurs pourront choisir le français ou l’anglais dans leurs paramètres pour l’ensemble de leur interface.
- **Salaires** — Seul le comptable pourra signaler la disponibilité du salaire, à une ou plusieurs personnes, au moment de son choix dès que le salaire sera disponible. Ce module ne calcule et ne modifie aucun salaire.
