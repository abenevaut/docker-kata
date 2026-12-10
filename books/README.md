# Les Katanomans — une suite de livres dont vous êtes le héros

Trois livres-jeux à embranchements, en français, aux histoires complètement
décorrélées des exemples des katas : une franchise de tacos mexicaine, un
festival de musique breton, un manoir hanté irlandais. Seuls les **principes**
des katas Docker migrent dans les histoires (recette figée, instance jetable,
reproductibilité, persistance, orchestration, moindre privilège…) — chaque
choix rapporte ou coûte des cristaux, et l'ordre des réponses est mélangé à
chaque partie.

## 🎮 Version interactive

Le dossier [`web/`](web/) contient la version jouable :

- [`web/index.html`](web/index.html) — la page unique, avec le thème intégré
- [`web/engine.js`](web/engine.js) — le moteur du livre-jeu (graphe narratif, mélange des réponses, bonus/malus, graduation)
- [`web/workflow.json`](web/workflow.json) — les 3 livres au format JSON

| Livre | Katas sources | Histoire |
|---|---|---|
| **I — Les Tacos de Tata Rosa** | `000` → `003` | Douze food-trucks hérités, une recette à garder identique partout, une sauce qui ne doit rien emprunter, une ardoise plus rapide que le four, et des « sauces mystères » d'un vendeur inconnu. Principes : image/conteneur, build reproductible, autonomie (static), service d'arrière-plan et cache, images non vérifiées |
| **II — Le Festival de Sainte-Ardoise** | `004` → `007` | Un orage, 300 bénévoles, un mode d'emploi à écrire avant que Gildas parte chercher des frites, une sculpture livrée sans son atelier, et un festival à remonter de zéro l'an prochain, sans vous. Principes : persistance, procédure écrite, multi-stage (atelier/œuvre), compose, noms stables, ordre de montage |
| **III — Le Manoir des Kavanagh** | `008`, `008bis`, `009` | Un manoir hanté audité avant la saison touristique : 112 clés en circulation, un trousseau complet trop partagé, un fournisseur recommandé par le cousin d'un ami, et un fantôme qui finit par remplir une carte de fidélité. Principes : structure reconstruisible, procédure maîtresse, moindre privilège, surface d'attaque, dépendances vérifiées |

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
