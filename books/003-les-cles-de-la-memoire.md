# Tome 3 — Les Clés de la Mémoire

*Tiré du kata `003-run-redis-service`.*

La Grande Bibliothécaire vous attend devant une porte scellée. « Derrière cette
porte sommeille **Redis**, l'esprit de mémoire vive. Il garde des **clés** et des
**valeurs**, et notre cache en a grand besoin. Réveille-le, mais dans un
conteneur, et écoute-le sur le port **1337**. »

---

**1.** Première étape : faire venir l'esprit. Que faites-vous ?

- `docker pull redis` (l'image officielle) → **2**
- `docker run redis` directement, sans préparation → **4**

**2.** L'image officielle `redis` est là. « Maintenant, réveille-le en **service
d'arrière-plan**, et ne fixe pas de mot de passe, on l'utilise en cache
clé-valeur, l'usage le plus simple. » Quelle incantation ?

- `docker run -d -p 1337:6379 --name my-redis redis:alpine` → **3**
- `docker run redis` dans un terminal déjà occupé → **5**

**3.** Le conteneur s'éveille en arrière-plan (`-d`), le port du vaisseau
**1337** est relié au port **6379** de l'esprit. La Bibliothécaire vous tend un
cristal de connexion :

```shell
docker exec -it my-redis redis-cli -p 6379
```

Que remarquez-vous ?

- Vous êtes **dans le conteneur**, face à l'interface `redis-cli` → **6**
- Le cristal vous renvoie sur **le port 1337** du vaisseau → **6** aussi : les deux chemins mènent à l'esprit, bravo pour avoir compris la correspondance de ports
- Vous tentez de vous connecter **sans conteneur lancé** → **7**

**4.** Sans image tirée au préalable, Docker la cherchera de toute façon — mais
vous n'avez rien décidé des ports, et le conteneur s'est réveillé dans votre
terminal, capturé. Couper le terminal, c'est l'étouffer. **FIN — service mal
réveillé.** Retournez au **1** et réfléchissez à `-d` et `-p`.

**5.** L'esprit s'est réveillé, mais il occupe tout votre terminal, et son
unique processus meurt dès que vous fermez la fenêtre. Il fallait le mode
**détaché** : `-d`. **FIN — un service doit vivre en arrière-plan.**
Retournez au **2**.

**6.** Face à l'esprit de mémoire, vous tentez vos premières clés :

```shell
SET kata:tome "Les Katanomans"
GET kata:tome
```

`"Les Katanomans"` jaillit du néant. La Bibliothécaire sourit : le cache du
*Cetacea* vit désormais dans un conteneur isolé, joignable depuis le vaisseau
sur le port 1337. **FIN — MISSION ACCOMPLIE.** Vous savez tirer, lancer et
interroger un service conteneurisé.

**7.** `redis-cli` reste muet : aucun conteneur n'écoute. On ne parle pas à un
service qui dort. **FIN — l'esprit n'était pas réveillé.** Retournez au **2**.

---

*Concepts rencontrés : `docker pull`, `docker run -d`, correspondance de ports
`-p 1337:6379`, `--name`, `docker exec`, `redis-cli`, usage clé-valeur.*
