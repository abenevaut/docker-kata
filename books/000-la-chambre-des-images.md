# Tome 0 — La Chambre des Images

*Tiré du kata `000-starter-kit`.*

Vous êtes **Yaal**, apprenti·e DevOps à bord du vaisseau-monde *Cetacea*. Ce matin,
l'Intendante vous convoque dans la Chambre des Images : des milliers de cocons
cristallins flottent dans la brume azurée.

---

**1.** « Chaque cocon est une **image** », explique l'Intendante. « Un modèle
immuable. Celui que tu actives devient un **conteneur** : une instance vivante,
isolée des autres. Mais avant d'activer quoi que ce soit, il te faut comprendre
comment naît une image. » Elle vous tend une dalle de pierre gravée. Que lisez-vous ?

- La dalle décrit une **série d'instructions pour construire une image** → rendez-vous au **2**.
- La dalle décrit « un ordinateur miniature sous cloche » → rendez-vous au **9**.

**2.** C'est un **Dockerfile** : `FROM`, `RUN`, `CMD`… un script qui copie des
fichiers, installe des logiciels, fixe des variables d'environnement. L'image
hérite d'une image parente : `FROM ubuntu:20.04`. Vous le reconnaissez. Où
l'image parente a-t-elle été trouvée ?

- On l'a **façonnée nous-mêmes à la main** → **9**
- On l'a **tirée d'un registre public** → **3**

**3.** « Le **Docker Hub** », sourit l'Intendante. « Le grand bazar des images.
Les officielles portent la marque `library`, comme `library/ubuntu`. » Un
marchand ambiant vous apostrophe : « Image exotique ! Pas chère ! » Que faites-vous ?

- Vous **achetez l image du marchand sans vérifier** → **10**
- Vous **recherchez une image officielle ou vérifiée** → **4**

**4.** L'image officielle en main, vous voulez en faire un conteneur. « Attention,
apprenti·e », dit l'Intendante. « Plusieurs conteneurs peuvent naître de la même
image. Ils courent **indépendamment** et partagent le **même noyau** du vaisseau.
» Que retenez-vous ?

- Les conteneurs sont des **machines virtuelles complètes** → **9**
- Les conteneurs **partagent le noyau et sont isolés** par des limites de ressources → **5**

**5.** La dalle s'illumine. Le Dockerfile gravé dessus montre :

```Dockerfile
FROM ubuntu:20.04
RUN apt-get update && apt-get install -y nginx
CMD ["nginx", "-g", "daemon off;"]
```

Que signifie la dernière ligne ?

- **CMD** lance nginx au premier plan quand le conteneur démarre → **6**
- **CMD** est un simple commentaire décoratif → **10**

**6.** Exact : sans `daemon off;`, nginx passerait en arrière-plan, son unique
processus se terminerait, et le conteneur s'arrêterait aussitôt. Vous prononcez
l'incantation. Le cocon s'ouvre : un conteneur de lumière vive en jaillit et se
met à servir des pages sur le réseau du vaisseau.

**7.** L'Intendante pointe une porte de bronze. « Le registre privé du vaisseau.
Certains préfèrent **GitHub** ou **Azure** pour héberger leurs images. » Vous
poussez la porte.

- Vous décidez de **publier votre image sur un registre** → **8**
- Vous rangez l'image dans votre **cache local** pour l'instant → **11**

**8.** Vous poussez votre image sur le registre du *Cetacea*. N'importe quel
membre de l'équipage peut désormais la tirer et en faire naître des conteneurs
identiques. **FIN — MISSION ACCOMPLIE.** Le cycle complet — Dockerfile → image →
registre → conteneur — n'a plus de secret pour vous.

**9.** Non ! Un conteneur n'est pas une machine virtuelle : il ne contient pas
d'OS complet, il **réutilise le noyau** de la machine hôte, d'où sa légèreté.
L'Intendante soupire et vous renvoie au paragraphe 1. **FIN — retournez lire le
starter-kit.**

**10.** Le marchand disparaît avec vos cristaux. Dans l'image exotique se cache
un **malware** : les images communautaires non vérifiées peuvent être piégées.
**FIN — trop confiante, trop confiant.** Vérifiez toujours la provenance d'une image.

**11.** Votre image dort dans le cache local. Rien ne se perd, mais rien ne se
partage. Vous entendez l'Intendante murmurer : « Un jour, il faudra pousser vers
un registre… » → retournez au **7** pour tenter l'expérience du registre.

---

*Concepts rencontrés : Dockerfile, image, conteneur, Docker Hub, registres,
héritage d'images, `CMD`, danger des images communautaires.*
