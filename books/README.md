# Les Katanomans — une suite de livres dont vous êtes le héros

Trois livres-jeux à embranchements, en français, ancrés dans la vie réelle du
développement logiciel : une agence web nantaise, une startup de réservation de
tables, un audit sécurité avant un gros contrat. Chaque choix fait avancer
l'histoire et rapporte ou coûte des cristaux (bonus/malus) ; la graduation finale
dépend du score accumulé. Les concepts des katas Docker servent les objectifs de
l'histoire — et l'ordre des réponses est mélangé à chaque partie.

## 🎮 Version interactive

Le dossier [`web/`](web/) contient la version jouable :

- [`web/index.html`](web/index.html) — la page unique, avec le thème intégré
- [`web/engine.js`](web/engine.js) — le moteur du livre-jeu (graphe narratif, mélange des réponses, bonus/malus, graduation)
- [`web/workflow.json`](web/workflow.json) — les 3 livres au format JSON

| Livre | Katas couverts | Histoire |
|---|---|---|
| **I — Ça marche sur ma machine** | `000` → `003` | Chez Marée Studio, agence web : livrer une démo client vendredi alors que rien ne compile pareil, déployer sur le vieux serveur du client, accélérer le catalogue avec un cache — et survivre à l'image trouvée sur un forum |
| **II — La nuit où la prod a tout oublié** | `004` → `007` | Chez Sardine, startup de réservation de tables : l'incident de garde à 2h du matin, la persistance des données, la conteneurisation de l'équipe, et la fin des commandes recopiées sur des post-it |
| **III — L'audit** | `008`, `008bis`, `009` | Trois jours d'audit sécurité avant la signature avec une chaîne d'hôtels : compose, dépôt reconstruisible, dépendances, images maigres, moindre privilège |

Chaque livre est un parcours à embranchements d'une dizaine de sections :
chaque choix oriente l'histoire, gagne des cristaux (bonne décision, jusqu'à
+15) ou en perd (mauvaise piste, jusqu'à −15), avec un feedback pédagogique à
chaque fois. La graduation finale dépend du score accumulé — de « ⚓ le contrat
s'envole… » à « 🏆 le meilleur dénouement ».

Comme le moteur charge `workflow.json` via `fetch`, servez le dossier `web/`
plutôt que d'ouvrir le fichier directement, par exemple :

```shell
cd web
python3 -m http.server 8000
```

puis ouvrez <http://localhost:8000>.

## 📖 Version Markdown (source)

| Livre | Kata inspiré | Concept travaillé |
|---|---|---|
| [Tome 0 — La Chambre des Images](000-la-chambre-des-images.md) | `000-starter-kit` | Dockerfile, image, conteneur, registre |
| [Tome 1 — La Boussole du Compilateur](001-la-boussole-du-compilateur.md) | `001-hello-world` | Exécuter un binaire isolé, images du Hub |
| [Tome 2 — Le Poids du Vide](002-le-poids-du-vide.md) | `002-from-scratch` | Image `FROM scratch`, compilation statique |
| [Tome 3 — Les Clés de la Mémoire](003-les-cles-de-la-memoire.md) | `003-run-redis-service` | Lancer un service en arrière-plan, ports |
| [Tome 4 — La Mémoire Perdue](004-la-memoire-perdue.md) | `004-run-sqlsrv-service` | Volumes et montage de répertoires |
| [Tome 5 — Le Golem de Node](005-le-golem-de-node.md) | `005-host-node-app` | Premier Dockerfile, tags d'image |
| [Tome 6 — Le Sceptre .NET](006-le-sceptre-dotnet.md) | `006-create-web-api` | Multi-stage build, Dockerfile VS |
| [Tome 7 — L'Orchestre Immobile](007-l-orchestre-immobile.md) | `007-create-node-app-with-docker-compose` | Docker Compose, multi-conteneurs |
| [Tome 8 — Le Vase de Sothis](008-le-vase-de-sothis.md) | `008-create-web-api-with-docker-compose` | Compose + Web API |
| [Tome 8 bis — L'Énigme du Ziggourat](008bis-l-enigme-du-ziggourat.md) | `008bis-dissociate-project-and-solution` | Dissocier projet et solution |
| [Tome 9 — Les Murmures du Réseau](009-les-murmures-du-reseau.md) | `009-chroot-node-app-and-security` | Sécurité, utilisateur non-root, scan |

Les katas correspondants (dans les dossiers `000-` à `009-` du dépôt) restent
la solution de secours officielle.
