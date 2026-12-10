# Les Katanomans — une suite de livres dont vous êtes le héros

Une série de livres-jeux en français, un par kata Docker du dépôt. Chaque aventure
reprend le concept pédagogique du kata correspondant : les bons choix sont les
bonnes commandes Docker, les mauvais choix mènent à des fins… instructives.

Vous êtes **Yaal**, apprenti·e DevOps du vaisseau *Cetacea*. Relisez bien chaque
paragraphe avant de choisir : aucun hasard là-dedans, que du `--help`.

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

## Comment jouer

- Commencez au **paragraphe 1** du tome choisi.
- À la fin de chaque paragraphe, choisissez et rendez-vous au paragraphe indiqué.
- Une *FIN* n'est jamais honteuse : elle vous explique quel concept Docker vous a trahi.
- Les katas correspondants (dans les dossiers `000-` à `009-`) sont la solution de secours officielle.
