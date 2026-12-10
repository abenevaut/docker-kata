# Tome 2 — Le Poids du Vide

*Tiré du kata `002-from-scratch`.*

Mekao vous confie une mission délicate : « Forge le binaire le plus **léger** du
vaisseau. Une image si pure qu'elle ne contient **rien** d'autre que ton programme. »

---

**1.** Dans l'atelier, deux moules se font face. Le premier, épais et confortable,
contient un système entier. Le second est… vide. Son étiquette dit `scratch`.
Lequel choisissez-vous ?

- **L'image de base habituelle**, remplie de bibliothèques → **7**
- **`FROM scratch`**, l'image vide → **2**

**2.** « Sage choix, apprenti·e. Mais réfléchis : ton exécutable devra porter
**tout seul** ce dont il a besoin. » Vous compilez :

```shell
gcc -o hello main.c
```

Puis vous tentez `FROM scratch` avec ce binaire copié dedans. Le conteneur démarre… et meurt
avec `no such file or directory`. Pourquoi ?

- Le binaire est **lié dynamiquement** à des bibliothèques absentes de l'image vide → **3**
- L'image `scratch` **interdit d'exécuter des programmes** → **8**

**3.** Exact : la compilation par défaut est **dynamique** — le binaire partage
des bibliothèques communes avec l'hôte. Plus petit, mais **dépendant**. Comment
forger un binaire autosuffisant ?

- `gcc -o hello main.c -static` → **4**
- `gcc -o hello main.c --tout-embarquer` (option inventée) → **9**

**4.** Le binaire enflé — mais **autonome** — est prêt. Votre Dockerfile :

```Dockerfile
FROM scratch
COPY hello /
CMD ["/hello"]
```

Que se passe-t-il à l'exécution ?

- `Hello, World!` s'affiche : le binaire contient tout ce qu'il faut → **5**
- Rien : il manque quand même un OS complet → **8**

**5.** Le conteneur le plus léger du *Cetacea* tourne. Mekao pèse les deux
moules sur sa balance de cristal : quelques **moctets** contre des centaines.
« Et souviens-toi », dit-il, « le binaire statique doit être compilé pour la
**bonne architecture** : rien d'autre ne l'exécutera. »

- Vous décidez de **comparer les tailles** des deux images → **6**
- Vous enchaînez sur la **taille du binaire dynamique** → **7**

**6.** Verdict de la balance : l'image `FROM scratch` est minuscule, l'image à
base complète, énorme. Moins d'encombrement, moins de surface d'attaque, un
démarrage instantané. **FIN — MISSION ACCOMPLIE.** Vous maîtrisez scratch et la
compilation statique.

**7.** L'image à base complète fonctionne, certes — des centaines de moctets
pour dire bonjour. Elle démarre lentement et embarque des milliers de
bibliothèques inutiles. **FIN — confortable, mais boursouflé.** Retournez au **1**
pour tenter le vide.

**8.** Non : `scratch` n'interdit rien, il ne contient simplement **rien**. Un
binaire **statique** s'y exécute très bien. **FIN — mauvais diagnostic.**
Retournez au **2**.

**9.** Le compilateur vous rit au visage : cette option n'existe pas. La bonne
option pour embarquer toutes les bibliothèques est le drapeau **`-static`**.
**FIN — pas d'incantation inventée.** Retournez au **3**.

---

*Concepts rencontrés : `FROM scratch`, liaison dynamique vs statique, `-static`,
taille d'image, autonomie du binaire.*
