# Tome 4 — La Mémoire Perdue

*Tiré du kata `004-run-sqlsrv-service`.*

Catastrophe : le grand livre de comptes du *Cetacea*, gardé par l'esprit **SQL
Edge**, a perdu toutes ses pages. L'Intendante grince des dents : « On a relancé
le conteneur, et *pouf*, plus rien. Pourquoi ? Et surtout : comment ne plus
jamais perdre une page ? »

---

**1.** Vous inspectez les restes. La faute est évidente… ou pas. Pourquoi les
données ont-elles disparu au redémarrage ?

- Par défaut, **les données d'un conteneur ne sont pas persistées** → **2**
- L'esprit SQL est **ventripotent** et les a mangées → **8**

**2.** « Deux remèdes », dit la Grande Bibliothécaire en sortant deux boîtes.
« La première : un **volume Docker**, rangé dans la partie du vaisseau gérée
par Docker, accessible seulement depuis Docker. La seconde : un **répertoire
monté** depuis l'hôte lui-même. » Vous devez lancer SQL Edge **deux fois** : sur
le port 1433 avec un volume, et sur le port 1434 avec un répertoire monté.
Premier service :

- `docker run -d -p 1433:1433 -v sqldata:/var/opt/mssql --name sql1 mcr.microsoft.com/azure-sql-edge` → **3**
- `docker run -d -p 1433:1433 --name sql1 mcr.microsoft.com/azure-sql-edge` (sans volume) → **7**

**3.** Le volume nommé `sqldata` vit désormais hors du conteneur. Que faites-vous
avant de continuer ?

- `docker volume create sqldata` avait déjà créé le volume ; vous **vérifiez avec `docker volume ls`** → **4**
- Vous montez **le même conteneur** pour le second service → **9**

**4.** Premier service debout. Second service, port 1434, avec un répertoire de
l'hôte cette fois :

- `docker run -d -p 1434:1433 -v /path/vers/mon/rep:/var/opt/mssql --name sql2 mcr.microsoft.com/azure-sql-edge` → **5**
- `docker run -d -p 1434:1433 -v sqldata:/var/opt/mssql --name sql2 mcr.microsoft.com/azure-sql-edge` (réutiliser le même volume) → **10**

**5.** Les deux gardiens tournent. Pour l'épreuve du feu, vous créez une table,
insérez une page, puis :

- Vous **détruisez les conteneurs** (`docker rm -f sql1 sql2`) et les relancez avec les mêmes options → **6**
- Vous **détruisez aussi les volumes**, pour bien nettoyer → **7**

**6.** Conteneurs repartis… et les pages sont **toujours là** : l'une dans le
volume Docker, l'autre dans le répertoire de l'hôte. Les données ont survécu à
la mort des conteneurs. L'Intendante raye votre nom du registre des suspect·es.
**FIN — MISSION ACCOMPLIE.** Vous savez persistez avec volumes et montages.

**7.** Conteneur relancé, pages inscrites, conteneur détruit… et les pages
s'évaporent à nouveau. Sans volume ni montage, tout meurt avec le conteneur —
et détruire le volume, c'est détruire les données avec. **FIN — le grand livre
est encore vierge.** Retournez au **2**.

**8.** L'esprit SQL proteste avec dignité : le coupable est l'**absence de
persistance par défaut** des conteneurs, pas son appétit. **FIN —
anthropomorphisme mal placé.** Retournez au **1**.

**9.** Un conteneur ne peut pas « être monté deux fois » : chaque service est
une **instance séparée** du même esprit, et la consigne exigeait justement
**deux services**. **FIN — consigne mal lue.** Retournez au **3**.

**10.** Deux services partageant le même volume : SQL Edge refuse ou corrompt
les données — deux gardiens ne peuvent pas écrire dans le même livre sans se
marcher dessus. **FIN — collision de gardiens.** Retournez au **4** : le second
attendait un **répertoire de l'hôte**.

---

*Concepts rencontrés : persistance des données, `docker volume create/ls`,
volume nommé vs répertoire monté (`-v`), ports 1433/1434, cycles de vie
conteneur/volume.*
