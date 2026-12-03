# Exercices SQL — Chiens pour tous

**Sprint 3 · Bases de données**

Mise en pratique du cours SQL sur la base d'un chenil fictif, « Chiens pour tous » : 3 tables reliées par des clés étrangères (`Chiens`, `Clients`, `Races`). On crée la base, on manipule les données, on écrit des requêtes de plus en plus avancées, puis on interroge la base depuis un script **Node.js**.

## La base de données

| Table | Contenu | Clés |
|---|---|---|
| `Clients` | Nom, prénom, adresse, ville, téléphone, email | `IdClient` |
| `Races` | Nom de la race | `IdRace` |
| `Chiens` | Nom, sexe, tatouage, date de naissance, pelage, prix et date de vente | `IdChien`, clés étrangères `IdRace` et `IdClient` |
| `Chats` | Nom, race, couleur (créée depuis Node.js) | `IdChat` |
| `AuditChiens` | Historique des modifications de la table `Chiens` (remplie par un trigger) | `IdAudit` |

Un chien sans `IdClient` n'est pas encore vendu.

## Les exercices

| Fichier | Chapitre | Contenu |
|---|---|---|
| `cours/cours_sql.sql` | CRUD | Création des tables (`PRIMARY KEY AUTOINCREMENT`, `CHECK`, `FOREIGN KEY`), `ALTER TABLE`, puis `INSERT`, `UPDATE` et `DELETE` (toujours avec un `WHERE`) |
| `cours/cours_sql2.sql` | Requêtes simples | `SELECT`, `DISTINCT`, `WHERE` (`AND`, `OR`, `IN`, `BETWEEN`, `LIKE`, `IS NULL`), dates avec `strftime`, `ORDER BY`, `LIMIT` / `OFFSET` |
| `cours/cours_sql3.sql` | Jointures et agrégats | `INNER JOIN` et `LEFT JOIN`, alias, concaténation `\|\|`, `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY` et `HAVING` |
| `cours/cours_sql4.sql` | Requêtes avancées | Sous-requêtes, vue, `CASE WHEN`, `EXISTS`, table d'audit et **trigger** `AFTER UPDATE` (avec `OLD`) |
| `node/chenil.js` | SQLite avec Node.js | Connexion à la base et lecture des 10 premiers chiens avec `db.all` |
| `node/chats.js` | SQLite avec Node.js | Création de la table `Chats`, insertions dans une **transaction** (`BEGIN`, `COMMIT` ou `ROLLBACK`) avec des **requêtes préparées** (`?`), puis lecture |

## Notions travaillées

- Clé primaire, clé étrangère et contraintes (`NOT NULL`, `DEFAULT`, `CHECK`)
- `AUTOINCREMENT` : un id supprimé n'est jamais réutilisé
- `NULL` (aucune valeur) n'est pas la même chose que `''` (texte vide) : on le teste avec `IS NULL`
- `AND` passe avant `OR` : les parenthèses changent le résultat
- `INNER JOIN` garde seulement les lignes liées, `LEFT JOIN` garde toutes les lignes de la table de gauche
- `COUNT(*)` compte toutes les lignes, `COUNT(colonne)` ignore les `NULL`
- `WHERE` filtre les lignes **avant** le regroupement, `HAVING` filtre les groupes **après**
- L'ordre des clauses : `SELECT` → `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`
- Un trigger s'exécute tout seul après une modification, et `OLD` contient la ligne avant la modification
- Avec Node.js : les requêtes sont **asynchrones**, donc `db.close()` va dans le callback de la dernière requête
- Les requêtes préparées protègent contre l'**injection SQL**
- Une transaction, c'est « tout ou rien » (le A de ACID : atomicité)
- `path.join(__dirname, ...)` pour un chemin qui ne dépend pas du dossier d'où on lance le script

## Structure

```
ChiensPourTous/
├── bases/
│   ├── chenil_v4.sqlite       # Base principale (chapitres 6 à 10)
│   ├── cours_sql.sqlite       # Base du chapitre CRUD
│   └── ...                    # Versions précédentes de la base
├── scripts-creation/
│   ├── load_v4.sql            # Recrée la base complète (tables + données)
│   └── ...                    # Versions précédentes
├── cours/
│   ├── cours_sql.sql          # CRUD
│   ├── cours_sql2.sql         # Requêtes simples
│   ├── cours_sql3.sql         # Jointures et agrégats
│   └── cours_sql4.sql         # Requêtes avancées
├── node/
│   ├── chenil.js              # Lecture des chiens
│   └── chats.js               # Table Chats + transaction
└── package.json
```

## Lancer les exercices

**Requêtes SQL** : avec l'extension **SQLite** de VS Code (alexcvzz).

1. `Ctrl+Shift+P` → **SQLite: Use Database** → choisir `bases/chenil_v4.sqlite`.
2. Sélectionner une requête, clic droit → **Run Selected Query**.

**Scripts Node.js** :

```bash
npm install      # la première fois seulement
node node/chenil.js
node node/chats.js
```
