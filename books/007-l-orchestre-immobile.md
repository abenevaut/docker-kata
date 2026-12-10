# Tome 7 — L'Orchestre Immobile

*Tiré du kata `007-create-node-app-with-docker-compose`.*

Le maître de chapelle déplie une partition à deux voix : une application Node
**et** son esprit de mémoire Redis. « Deux musiciens, un pupitre unique. Tu
pourrais les réveiller un par un… ou écrire la partition une bonne fois pour
toutes. »

---

**1.** Jusqu'ici, vous réveilliez les musiciens à la main :

```shell
docker run -d -p 1337:6379 --name my-redis redis:alpine
```

Le maître propose une **partition écrite**. Comment s'appelle-t-elle ?

- Un fichier `docker-compose.yml` (ou `compose.yml`) → **2**
- Un script Bash de dix lignes → **7**

**2.** Vous gravez la partition :

```yml
services:
  redis:
    image: redis:alpine
    ports:
      - "1337:6379"
```

Que fait `docker compose` avec ce fichier ?

- Il **crée et démarre tous les services** d'une seule commande → **3**
- Il **traduit** le YAML en commandes `docker run` et vous demande de les exécuter vous-même → **8**

**3.** Deuxième voix : votre application Node. Elle doit parler à Redis. Dans
la partition, l'app atteint le musicien par :

- Le **nom du service** (`redis`) — Compose crée un réseau où les services se résolvent par leur nom → **4**
- Une adresse IP **codée en dur**, trouvée à la main → **9**

**4.** La partition complète :

```yml
services:
  redis:
    image: redis:alpine
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      REDIS_URL: redis://redis:6379
    depends_on:
      - redis
```

Comment lancez-vous l'orchestre ?

- `docker compose up -d --build` → **5**
- `docker compose up -d --build redis` uniquement → **10**

**5.** Les deux voix s'élèvent ensemble. Que fait `depends_on` ?

- Il garantit que **redis démarre avant app** → **6**
- Il **lie le cycle de vie** : si redis meurt, app est tuée aussitôt → **9**

**6.** L'orchestre joue. `docker compose ps` montre vos deux musiciens ;
`docker compose down` les congédie tous les deux d'un geste. Le maître de
chapelle baisse sa baguette : « Un pupitre, un fichier, **une** commande pour
vingt musiciens si l'œuvre l'exige. » **FIN — MISSION ACCOMPLIE.** Vous
dirigez un orchestre multi-conteneurs avec Compose.

**7.** Le script Bash enchaîne les `docker run` à la main : ordre à respecter,
options à ressaisir, aucune garantie de cohérence entre deux machines.
**FIN — chef de chœur épuisé.** Retournez au **1**.

**8.** Non : `docker compose` **exécute** lui-même la partition — c'est bien le
but, définir et lancer l'application entière avec une seule commande.
**FIN — partition muette.** Retournez au **2**.

**9.** `depends_on` ne fait **que l'ordre de démarrage** — pas la santé, ni le
cycle de vie (utilisez `condition: service_healthy` pour plus de garanties).
Quant aux IP codées en dur : elles changent à chaque lever de rideau, tandis
que le **nom du service** est stable. **FIN — liaisons fragiles.**
Retournez au **4**.

**10.** Un seul musicien au pupitre : l'application est restée dans les
coulisses. `up` sans nom de service lance **tout** l'orchestre.
**FIN — solo improvisé.** Retournez au **4**.

---

*Concepts rencontrés : `docker-compose.yml`, `services`, `build` vs `image`,
réseau par défaut et résolution par nom, `depends_on`, `up -d`, `ps`, `down`.*
