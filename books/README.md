# Les Katanomans — une suite de livres dont vous êtes le héros

Trois livres-jeux à embranchements, en français : des contextes applicatifs
**différents de ceux des katas** (Go, Python, Java — pas Node ni .NET), mais des
questions qui portent sur de **vraies commandes et décisions Docker** propres à
chaque histoire. Chaque choix rapporte ou coûte des cristaux, l'ordre des
réponses est mélangé à chaque partie, et la graduation finale dépend du score.

## 🎮 Version interactive

Le dossier [`web/`](web/) contient la version jouable :

- [`web/index.html`](web/index.html) — la page unique, avec le thème intégré
- [`web/engine.js`](web/engine.js) — le moteur du livre-jeu (graphe narratif, mélange des réponses, bonus/malus, graduation)
- [`web/workflow.json`](web/workflow.json) — les 3 livres au format JSON

| Livre | Katas sources | Histoire |
|---|---|---|
| **I — La Criée de Concarneau** | `000` → `003` | Une criée de poisson modernise sa prédiction des marées en Go, distribue un binaire dans une image `FROM scratch`, monte un cache Memcached pour les enchères — et survit à l'image d'un consultant venu d'un forum |
| **II — La Nuit de la Coop Balise** | `004` → `007` | Une coopérative de coursiers à vélo, un incident PostgreSQL à 2h47, un Dockerfile FastAPI, un multi-stage Python, et la fin du mur de post-its grâce à Compose |
| **III — L'Audit de Ciné Ravel** | `008`, `008bis`, `009` | Une chaîne de cinémas, une API Spring Boot, un investisseur et son auditeur : build dans le compose, chemins recousus après réorga du dépôt, dépendances à jour, image maigre multi-stage, `USER` non-root |

Les concepts des katas sont bien là — `docker run -d -p`, `CMD` vs `RUN`, `EXPOSE`
vs `-p`, volumes, multi-stage, noms de services, `USER` — mais appliqués à des
situations qui n'existent que dans les livres, avec leurs propres ports, noms et
paramètres.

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
