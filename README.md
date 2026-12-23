# Yalla

Application pour apprendre l'arabe, installable sur iPhone comme une vraie app, avec mise à jour automatique via GitHub Pages. Même base technique que Sport et MADA.

## Installation

1. Crée un dépôt public sur [github.com/new](https://github.com/new), par exemple `Yalla`
2. **Add file → Upload files**, puis glisse **tous les fichiers de ce dossier** à la racine (pas le dossier lui-même)
3. **Settings → Pages** → Source : *Deploy from a branch*, branche **main**, dossier **/ (root)** → **Save**
4. Attends environ 1 minute, l'adresse apparaît : `https://tonpseudo.github.io/Yalla/`
5. Ouvre-la dans **Safari** → **Partager** → **Sur l'écran d'accueil**

## Mettre à jour

**Pour passer à la 1.2.0 : envoie `index.html`, `sw.js`, `voix.bin` et `README.md`** (Add file → Upload files, ils remplacent les anciens). `voix.bin` doit partir en même temps que `index.html`. Si tu viens de la 1.0.0, ajoute `voix-LICENSE.txt` et `manifest.json`.

Pour les versions suivantes, le fichier à changer est presque toujours `index.html`.

1. Sur GitHub, ouvre `index.html` → crayon (**Edit**)
2. Remplace tout le contenu par la nouvelle version → **Commit changes**
3. Rouvre l'app : elle vérifie à chaque lancement et se recharge seule. Pour forcer : **Réglages → Rechercher une mise à jour**

L'app compare son numéro à la ligne `APP_VERSION = "…"` du fichier en ligne. Sans changement de ce numéro, pas de mise à jour. Si une leçon est en cours, la mise à jour attend qu'elle soit finie.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'app : contenu, design, logique |
| `glass-lib.js` | Verre liquide, identique à celui de Sport. S'il manque, un menu simple prend le relais |
| `voix.bin` | Tous les enregistrements : mots, phrases, lettres et syllabes |
| `font-*.woff2` | Polices : Rakkas (titres arabes), Alyamama (lecture arabe), Alexandria (français) |
| `sw.js` | Permet d'ouvrir l'app sans réseau |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png`, `favicon-32.png` | Installation et icônes |
| `glass-lib.LICENSES.txt`, `font-LICENSES.txt`, `voix-LICENSE.txt` | Licences, à garder dans le dépôt |

`glass-lib.js`, les polices et `voix.bin` sont gardés en cache. Si l'un d'eux change un jour, il faut aussi augmenter le numéro `yalla-v3` dans `sw.js`. `voix.bin` et `index.html` vont ensemble : la liste des enregistrements est dans `index.html`.

## Contenu

- **Accueil** : la prochaine étape, l'objectif quotidien, le mot du jour, les révisions
- **Parcours** : 8 niveaux, 49 étapes, de zéro aux bases. On commence à l'oreille, puis les lettres arrivent deux par deux avec des mots lisibles, puis de courtes phrases. Chaque niveau finit par un bilan (7 sur 10 pour passer). « Je connais déjà ce niveau » permet de sauter
- **Tous les chapitres** (en bas du parcours) : 16 thèmes, 192 mots, 48 phrases, pour la suite
- **Alphabet** : les 28 lettres à revoir, écouter et tracer, six fiches sur l'écriture
- **Jouer** : Paires, Chrono, Points, Lettres. Un jeu s'ouvre quand tu connais assez de mots ou de lettres
- **Statistiques** : semaine, mois, année, série, mots maîtrisés, mots à renforcer
- **Réglages** : thème, liquid glass, objectif, translittération, voyelles, voix, mise à jour, export et import

Un mot revient en révision après 1, 2, 5, 12, 30 puis 75 jours. Une erreur le ramène au lendemain.

## Voix arabe

Les enregistrements sont dans `voix.bin` et ne dépendent pas des voix de l'iPhone. Si tu n'entends rien : monte le volume, puis **Réglages → Tester la voix arabe** dans l'app. Le message sous le bouton dit si le fichier est bien chargé.

Voix de synthèse produite avec Supertonic 3 (Supertone, licence OpenRAIL-M).

## Données

Tout reste sur ton iPhone (`localStorage`, clés commençant par `yalla_`). Pense à **exporter** de temps en temps depuis les réglages.
