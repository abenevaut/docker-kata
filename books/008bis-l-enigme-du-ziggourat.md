# Tome 8 bis — L'Énigme du Ziggourat

*Tiré du kata `008bis-dissociate-project-and-solution`.*

Le ziggourat de la solution .NET s'effrite : le projet Web API vit encore dans
la salle commune, mais les gardiens exigent qu'il **déménage dans sa propre
aile** — sans briser la solution, ni le Dockerfile, ni le `compose.yml`.

---

**1.** Première épreuve : déplacer le dossier du projet vers sa nouvelle aile.
Que faites-vous ?

- Vous **déplacez le dossier** du projet (avec son `.csproj`) vers son nouvel emplacement → **2**
- Vous **copiez** le projet aux deux endroits, pour être sûr·e → **7**

**2.** À la réouverture de la solution, un point d'exclamation rouge flotte sur
le projet : le lien de la solution pointe vers l'ancienne aile. Que faites-vous
dans Visual Studio ?

- Vous **retirez l'ancien lien** puis **ajoutez le projet existant** depuis son nouvel emplacement → **3**
- Vous **renommez** l'ancien dossier en `AncienAile_Backup_2` et espérez que ça passe → **8**

**3.** Le projet réapparaît dans l'Explorateur de solutions. Mais la prêtresse
du ziggourat vous tend le fichier `.sln` ouvert dans un éditeur de texte :

```
Project("{GUID}") = "Sothis.WebApi", "Sothis.WebApi\Sothis.WebApi.csproj", "{GUID2}"
```

Que vérifiez-vous ?

- Que **le chemin relatif** pointe vers le nouvel emplacement → **4**
- Rien : Visual Studio a **toujours raison**, nul besoin de vérifier → **9**

**4.** Chemin corrigé. Mais un mur se dresse : le `Dockerfile` et le
`compose.yml` référencent l'ancien contexte de build. La prêtresse demande le
rituel complet :

- Vous ajustez **le contexte de build** dans `compose.yml` (ex. `build: ./Sothis.WebApi`) et les chemins `COPY` du Dockerfile → **5**
- Vous laissez les chemins d'origine : « ils se répareront tout seuls » → **10**

**5.** `dotnet build` puis `docker compose up -d --build` : le ziggourat
s'illumine, projet dans son aile, solution intacte, conteneurs dressés. La
prêtresse grave votre nom dans la pierre : **FIN — MISSION ACCOMPLIE.** Dissocier
projet et solution, c'est déplacer des fichiers **et** recoudre tous les liens :
`.sln`, Dockerfile, Compose.

**6.** (*secours*) Si le build échoue avec « fichier introuvable », c'est
presque toujours un **chemin relatif** resté à l'ancienne aile : `.sln`,
`.csproj` référencé par d'autres projets, `COPY` du Dockerfile, contexte
`build:` du Compose. Vérifiez-les un par un. → retournez au **5**.

**7.** Deux copies du même projet : bientôt deux vérités divergentes, des
modifications dans l'une, un build dans l'autre. Un projet n'a qu'**une seule
demeure**. **FIN — ziggourat dédoublé.** Retournez au **1**.

**8.** Renommer l'ancien dossier ne corrige pas le lien : la solution cherche
encore l'ancien chemin, désormais introuvable. Le rituel veut **Remove** puis
**Add > Existing Project**. **FIN — mausolée renommé.** Retournez au **2**.

**9.** Visual Studio recoud le plus souvent le lien tout seul — mais pas
toujours, et le `.sln` reste un simple fichier texte que vous pouvez (et devez
savoir) vérifier à la main. **FIN — foi aveuglante.** Retournez au **3**.

**10.** Les chemins d'origine pointent dans le vide ; le contexte de build ne
trouve plus le Dockerfile ou les sources à copier. Rien ne se répare tout seul
en DevOps. **FIN — murmures dans les couloirs.** Retournez au **4**.

---

*Concepts rencontrés : structure `.sln` / `.csproj`, déplacement de projet,
Remove + Add Existing Project, chemins relatifs dans le `.sln`, contexte de
build Dockerfile/Compose.*
