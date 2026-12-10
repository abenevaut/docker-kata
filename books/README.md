# Les Katanomans — une suite de livres dont vous êtes le héros

Une série de livres-jeux en français, un par kata Docker du dépôt. Chaque aventure
reprend le concept pédagogique du kata correspondant : les bonnes réponses sont
les bonnes commandes Docker, et chaque étape rapporte des points.

Vous êtes **Yaal**, apprenti·e DevOps du vaisseau *Cetacea*.

## 🎮 Version interactive

Le dossier [`web/`](web/) contient la version jouable :

- [`web/index.html`](web/index.html) — la page unique, avec le thème intégré
- [`web/engine.js`](web/engine.js) — le moteur du workflow (texte → réponses → points → graduation)
- [`web/workflow.json`](web/workflow.json) — les 11 aventures au format JSON

Chaque tome est un parcours guidé : une narration, une question par étape, des
points pour la bonne réponse (avec une explication pédagogique en cas d'erreur),
et une graduation finale selon le score — de « ⚓ Apprenti à retravailler » à
« 🏆 Maître DevOps du Cetacea ».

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
