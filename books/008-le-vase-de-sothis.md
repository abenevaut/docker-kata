# Tome 8 — Le Vase de Sothis

*Tiré du kata `008-create-web-api-with-docker-compose`.*

Le vase de Sothis, relique .NET, doit être exposé au vaisseau entier — mais cette
fois par **la partition Compose**, pas à la main. L'Intendante croise les bras :
« Le tome 6 t'a appris le Dockerfile multi-étages. Le tome 7, la partition.
Fusionne les deux. »

---

**1.** Votre `compose.yml` commence. Pour le service `sothis`, l'image n'existe
pas encore sur le Hub : il faut la **construire depuis un Dockerfile**. Quelle
entrée choisissez-vous ?

- `build: .` (avec le `Dockerfile` du projet) → **2**
- `image: sothis:latest` en espérant qu'elle existe quelque part → **7**

**2.** Le vase écoute en interne sur le port **8080**. Le vaisseau doit
l'atteindre sur le port **3000**. Votre partition :

```yml
services:
  sothis:
    build: .
    ports:
      - "3000:8080"
```

L'Intendante fonce sourcils : « Et si le vase a besoin de sa base de données ?
On la met dans la partition ? »

- Oui : un service `db` **dans le même `compose.yml`** → **3**
- Non : on lance la base **à la main** dans un autre terminal → **8**

**3.** Vous ajoutez la base SQL Edge avec son volume, comme au tome 4 :

```yml
  db:
    image: mcr.microsoft.com/azure-sql-edge
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_SA_PASSWORD: "Str0ng!Passw0rd"
    volumes:
      - sothis-data:/var/opt/mssql
volumes:
  sothis-data:
```

Le vase, lui, doit joindre la base. Quel nom d'hôte utilise sa chaîne de
connexion ?

- `db`, le **nom du service** Compose → **4**
- `localhost` — tout est dans la même machine après tout → **9**

**4.** La partition est complète : `build`, `ports`, service `db`, volume nommé,
réseau implicite. Comment dressez-vous le vase ?

- `docker compose up -d --build` → **5**
- `docker build` puis `docker run` séparés, un par un → **10**

**5.** `docker compose up` construit l'image (si besoin), crée le réseau,
réveille le vase et sa base dans l'ordre de `depends_on`, branche les ports et
le volume. Une visite à `http://localhost:3000` confirme : **le vase de Sothis
rayonne**. **FIN — MISSION ACCOMPLIE.** Dockerfile multi-étages + partition
Compose : la fusion des tomes 6 et 7.

**6.** (*secours*) Le vase reste noir ? Vérifiez le port interne du runtime
(.NET 8 écoute sur **8080**, pas 80) et le mappage `"3000:8080"`. → retournez
au **5**.

**7.** `image:` ne **construit** rien : il ne fait que tirer une image existante.
Pour construire depuis un Dockerfile, c'est `build:`. **FIN — vase introuvable
dans les registres.** Retournez au **1**.

**8.** Une base lancée à la main vit hors de la partition : hors du réseau
Compose, hors du `down`, hors du versionnage. **FIN — relicque bâtard.**
Retournez au **2**.

**9.** `localhost`, dans le conteneur du vase, désigne… le conteneur du vase.
Les services Compose se joignent par leur **nom de service** via le réseau que
Compose crée. **FIN — on ne se parle pas à soi-même.** Retournez au **3**.

**10.** Ça fonctionne… une fois. Mais aucune partition n'est gravée : rien n'est
reproductible pour l'équipage suivant. Le kata demandait précisément le fichier
`compose.yml`. **FIN — artisan sans partition.** Retournez au **4**.

---

*Concepts rencontrés : `build` dans Compose, mappage de ports .NET (8080),
service de base de données, `environment`, volume nommé dans Compose, réseau
et noms de services, `docker compose up --build`.*
