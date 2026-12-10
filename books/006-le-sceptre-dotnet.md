# Tome 6 — Le Sceptre .NET

*Tiré du kata `006-create-web-api`.*

La Guilde des Orfèvres vous mène à l'**atelier Visuel** : sur l'établi repose un
sceptre .NET 8.0 — une Web API toute neuve, mais qui refuse de quitter
l'atelier. « Donne-lui le **support Docker** », ordonne la Guilde, « et fais-le
en **trois coups de burin** : un Dockerfile à étages. »

---

**1.** Dans l'atelier, un clic droit sur le projet ouvre le menu. Que
choisissez-vous ?

- **Add > Docker Support** → **2**
- **Add > New Item**, puis un Dockerfile écrit d'un seul bloc d'une seule pièce → **7**

**2.** La fenêtre de personnalisation s'ouvre : OS cible, distribution, solution,
projet à conteneuriser, framework. Vous choisissez Linux, puis l'orfèvre
déploie le schéma gravé : le Dockerfile **multi-étages**. Premier étage :

```Dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
```

À quoi sert cet étage ?

- C'est l'étage **d'exécution** : le socle minimal pour faire tourner l'app → **3**
- C'est l'étage de **compilation** avec le SDK complet → **8**

**3.** Deuxième étage, le burin du constructeur :

```Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
```

Puis copie des sources, `dotnet restore`, `dotnet publish`. Que devient ce
gros étage `sdk` dans l'image finale ?

- Il est **écarté** : seul l'étage final est embarqué → **4**
- Il est **fusionné** avec le reste, à titre de secours → **9**

**4.** Troisième coup de burin : l'étage final copie **uniquement** les fichiers
publiés dans l'étage `base`, et `EXPOSE`/`ASPNETCORE_URLS` ouvre les portes du
sceptre. Pourquoi ce découpage ?

- L'image finale est **plus petite** : pas de SDK, pas de sources, seulement le nécessaire → **5**
- C'est une tradition de la Guilde, sans autre intérêt → **10**

**5.** Vous gravez :

```shell
docker build -t sceptre-dotnet .
docker run -d -p 5000:8080 --name sceptre sceptre-dotnet
```

Une requête vers l'API… réponse ! La Guilde vous remet la **lime d'argent**.
« Orfèvre DevOps, tu as appris qu'une belle image est une image **étirée en
étages** : construire lourd, livrer léger. » **FIN — MISSION ACCOMPLIE.**

**6.** (*secours*) Si l'API reste muette, vérifiez le port d'écoute interne
(`ASPNETCORE_URLS` / port 8080 en .NET 8) et la correspondance `-p`. →
retournez au **5**.

**7.** Le Dockerfile d'un seul bloc embarque le SDK entier dans l'image finale :
centaines de moctets d'outils inutiles au runtime, surface d'attaque béante.
**FIN — sceptre plombé.** Retournez au **1** pour laisser l'atelier générer le
multi-étages.

**8.** Non : `aspnet:8.0` est le **runtime** seul, sans SDK. L'étage de
compilation, lui, utilise `sdk:8.0`. **FIN — socle et atelier confondus.**
Retournez au **2**.

**9.** Non : chaque étage construit une couche indépendante ; l'image finale
n'inclut **que** les étages désignés (`--target`, `FROM ... AS final`). Le
SDK reste sur l'établi. **FIN — étages soudés dans votre tête.**
Retournez au **3**.

**10.** La tradition a un intérêt : taille, sécurité, vitesse de déploiement.
Un multi-stage construit avec le SDK et livre avec le runtime seul.
**FIN — traditionaliste sans foi ni loi… technique.** Retournez au **4**.

---

*Concepts rencontrés : Docker Support de Visual Studio, multi-stage build,
`aspnet:8.0` vs `sdk:8.0`, `dotnet publish`, exposition de port, taille
d'image finale.*
