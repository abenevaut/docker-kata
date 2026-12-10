# Tome 5 — Le Golem de Node

*Tiré du kata `005-host-node-app`.*

L'Archiviste dépose sur votre établi un `app.js` vivant — une petite
application Node qui geint d'être captive d'une machine. « Façonne-lui un
**golem** : un Dockerfile, une image, un conteneur. Et qu'il soit joignable
depuis le vaisseau. »

---

**1.** Première pierre : par quoi commence votre Dockerfile ?

- `FROM node:20-slim` → **2**
- `FROM ubuntu:20.04` puis installation manuelle de Node → **7**

**2.** « `20-slim` », commente l'Archiviste. « Le **tag** désigne la version et
la **variante**. Pourquoi `slim` plutôt que `node:20` tout court ? »

- La variante **slim** est plus petite, avec moins de dépendances → **3**
- Le tag ne change **que le numéro de version esthétique** → **8**

**3.** Image choisie. Deuxième pierre : faire entrer l'application dans le golem.

- `COPY app.js .` (après un `WORKDIR /app`) → **4**
- `ADD app.js .`, sans `WORKDIR`, au petit bonheur → **9**

**4.** Troisième pierre : ordonner au golem de **vivre**.

- `CMD ["node", "app.js"]` → **5**
- `RUN node app.js` (lancé à la **construction** de l'image) → **10**

**5.** Le golem respire dans son atelier. Reste à l'ouvrir au vaisseau. Votre
lancement :

- `docker run -d -p 3000:3000 --name golem-node mon-image-node` → **6**
- `docker run -d --name golem-node mon-image-node` → **11**

**6.** L'application répond sur le port 3000 du vaisseau. L'Archiviste frappe
le golem du plat de la main : « Not bad, apprenti·e. Retiens l'ordre des
pierres : **FROM**, **WORKDIR**, **COPY**, **CMD**, puis `run -p`. C'est la
même grammaire pour toutes les images à venir. » **FIN — MISSION ACCOMPLIE.**
Votre premier Dockerfile de A à Z vit et répond.

**7.** Partir d'Ubuntu et installer Node à la main alourdit l'image, rallonge
le build, et réinvente ce que l'image officielle `node` fait déjà parfaitement.
**FIN — golem boursouflé.** Retournez au **1**.

**8.** Les tags portent un sens précis : version, variante (`slim`, `alpine`,
`buster`…), reproductibilité. `20-slim` garantit consistence et légèreté.
**FIN — le tag n'est pas décoratif.** Retournez au **2**.

**9.** Sans `WORKDIR`, les fichiers atterrissent on ne sait où ; `ADD` ici
n'apporte rien que `COPY` ne fasse mieux (réservez `ADD` aux URLs et archives
locales). **FIN — golem désorienté.** Retournez au **3**.

**10.** `RUN` s'exécute **à la construction** de l'image, pas au démarrage du
conteneur : l'application a tourné pendant le build, puis le golem est né vide
et immobile. **FIN — pierre mal placée.** Retournez au **4**.

**11.** Le golem vit, mais personne du vaisseau ne peut lui parler : sans `-p`,
le port est muré à l'intérieur du conteneur. **FIN — golem muet.**
Retournez au **5**.

---

*Concepts rencontrés : `FROM`, tags et variantes (`20-slim`), `WORKDIR`,
`COPY` vs `ADD`, `CMD` vs `RUN`, `docker run -d -p`, exposition de port.*
