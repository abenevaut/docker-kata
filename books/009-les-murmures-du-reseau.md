# Tome 9 — Les Murmures du Réseau

*Tiré du kata `009-chroot-node-app-and-security`.*

Des murmures rongent le réseau du *Cetacea : une ombre glisse entre les
conteneurs. Le Conseil vous mandate : auditez le golem de Node du tome 5, et
rétorquez-le pour qu'aucune ombre ne puisse plus l'habiter.

---

**1.** Première écoute : les **dépendances** de l'application murmurent.
Que faites-vous ?

- Vous les mettez à jour et vérifiez les **vulnérabilités connues** (npm audit, mises à jour) → **2**
- Vous les laissez telles quelles : « elles fonctionnent » → **7**

**2.** Deuxième écoute : l'image elle-même. Que faites-vous ?

- Vous **scannez l'image** avec un outil dédié (Trivy, Clair, ou le scan intégré) → **3**
- Vous lisez le Dockerfile **à voix basse** et concluez qu'elle va bien → **8**

**3.** Le scan crie : l'image de base est trop riche. Quel choix réduit la
**surface d'attaque** ?

- `FROM node:20-slim` (base minimale) plutôt que `node:20` complet → **4**
- `FROM node:20` parce qu'« on ne sait jamais ce qu'il faudra plus tard » → **9**

**4.** Troisième murmure : la construction laisse traîner outils et sources
dans l'image finale. Le remède du kata :

```Dockerfile
FROM node:20-slim AS builder
WORKDIR /home/node/app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-slim
WORKDIR /home/node/app
COPY --from=builder /home/node/app ./
```

Comment s'appelle cette technique ?

- Le **multi-stage build** : le tailleur reste à l'atelier, seule la robe part → **5**
- Le **chroot inversé** : on emprisonne l'hôte à la place du conteneur → **10**

**5.** Dernier murmure, le plus grave : dans le conteneur, l'application
tourne en **root**. Si l'ombre prend l'application, elle prend la couronne.
Que faites-vous ?

- Vous créez un utilisateur dédié et l'utilisez : `USER node` (utilisateur non-root fourni par l'image), avec `chown` sur les répertoires utiles → **6**
- Vous laissez root : « c'est plus simple pour les permissions » → **9**

**6.** Récapitulatif du Conseil : dépendances à jour, image scannée, base
`slim`, multi-stage, utilisateur **non-root**. L'ombre glisse sur le golem
réfigé et ne trouve plus aucune prise. Le réseau se tait.
**FIN — MISSION ACCOMPLIE.** Vous savez rétorquer une application
conteneurisée ; c'est le tome qui clôt la suite — pour l'instant.

**7.** Une dépendance vulnérable, c'est une porte laissée ouverte : les
attaquants ne murmurent que dans les bibliothèques négligées. **FIN — l'ombre
a trouvé la porte.** Retournez au **1**.

**8.** Une lecture à voix basse ne remplace pas un **scan automatisé** : les
vulnérabilités connues sont cataloguées (CVE), et les outils les croisent avec
vos versions exactes. **FIN — confiance sans contrôle.** Retournez au **2**.

**9.** Plus une image embarque de logiciels, plus elle offre de prises à
l'ombre ; et root dans le conteneur, c'est la couronne offerte à quiconque
franchit la porte. **FIN — surface d'attaque béante.** Retournez au **3**.

**10.** Non : c'est le **multi-stage build**. Le chroot, lui, est une technique
d'isolation historique qui change la racine visible d'un processus — utile à
connaître, mais ce n'est pas ce que grave ce Dockerfile. **FIN — terminologie
confuse.** Retournez au **4**.

---

*Concepts rencontrés : vulnérabilités des dépendances, scan d'images (Trivy,
Clair, scan intégré), image minimale, multi-stage build, `USER node` et
droits non-root, surface d'attaque.*
