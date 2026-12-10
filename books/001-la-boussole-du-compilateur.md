# Tome 1 — La Boussole du Compilateur

*Tiré du kata `001-hello-world`.*

Un parchemin est épinglé sur la porte de votre cabine : un programme C qui
n'attend qu'une chose — imprimer `Hello, World!` sur un écran. Mais le parchemin
ne dit pas sur **quel** écran, ni avec **quel** compilateur.

---

**1.** Le vieux Mekao, forgeron de binaires, vous arrête : « Ce programme, pour le
faire naître, il faut un compilateur. Lequel choisis-tu ? »

- **GCC**, le compilateur des terres Linux → **2**
- Le **compilateur de l'hôte, quel qu'il soit**, sans réfléchir → **7**

**2.** « Bien », grogne Mekao. « Sur Linux, on forge ainsi :

```shell
gcc -o hello main.c
```

» Mais l'exécutable né de cette forge, fonctionnera-t-il partout ?

- Oui, **un exécutable est universel** → **7**
- Non, **il dépend de l'OS et des bibliothèques de l'hôte** → **3**

**3.** « Exact. Tes camarades sous Windows forgent autrement — `cl /Fe:hello.exe
main.c` — et leurs binaires ne tournent pas chez toi. » Mekao ouvre une armoire
pleine de **cristaux d'environnement isolé**. « Ces images préfabriquées
contiennent tout ce qu'il faut : application, dépendances, configuration. »
Que faites-vous ?

- Vous prenez **l'image officielle GCC depuis le Docker Hub** → **4**
- Vous installez GCC **directement sur le vaisseau** → **8**

**4.** Dans votre terminal runique s'inscrit :

```shell
docker run --rm -v "$PWD:/src" -w /src gcc:latest gcc -o hello main.c
```

Le cristal s'active, compile, et rend la main. Que s'est-il passé ?

- Le compilateur a tourné **dans un conteneur**, avec les sources montées → **5**
- Le compilateur a **remplacé le compilateur du vaisseau** → **9**

**5.** L'exécutable `hello` repose dans votre répertoire. Mekao vous observe :
« Et maintenant ? »

- Vous l'exécutez : `./hello` → **6**
- Vous l'archivez **sans le tester** → **10**

**6.** `Hello, World!` scintille sur l'écran. L'environnement du cristal a compilé
exactement comme sur les terres Linux, **quelle que soit votre machine**. Le
mystérieux `--rm` du sort a même nettoyé le conteneur après usage. Mekao hoche la
tête. **FIN — MISSION ACCOMPLIE.** Vous savez utiliser un binaire via Docker.

**7.** L'exécutable sème le chaos : bibliothèques manquantes, formats incompatibles.
Chaque système d'exploitation forge et consomme ses propres binaires.
**FIN — l'universalité était un mythe.** Relisez : compilation dépendante de l'OS.

**8.** GCC s'installe sur le vaisseau… puis le voisin en installe une autre
version, un conflit de dépendances éclate, et votre forge ne reproduit plus les
mêmes binaires que votre voisine. **FIN — l'enfer des dépendances.** C'est
précisément ce que l'environnement isolé du conteneur évite.

**9.** Non : le conteneur a **son propre** compilateur, isolé. Celui du vaisseau
n'a pas été touché — c'est tout l'intérêt. **FIN — mauvaise lecture du sort.**
Retournez au **4**.

**10.** Trois mois plus tard, l'archive refuse de tourner : personne n'avait
vérifié que le binaire fonctionnait hors de sa forge. **FIN — l'artisan teste
son œuvre.** Retournez au **5**.

---

*Concepts rencontrés : GCC, dépendance à l'OS, image du Hub, `docker run`,
montage de volume, `--rm`, reproductibilité des builds.*
