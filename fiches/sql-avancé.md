# 🔎 La requête avancée

```sql
SELECT m.manager_id, r.*
FROM unnest($1::int[]) AS m(manager_id)
JOIN LATERAL (
  SELECT r.*
  FROM "restaurant" r
  WHERE r.manager_id = m.manager_id
  ORDER BY r."${orderBy}" ${direction}
  OFFSET $3
  LIMIT $2
) r ON TRUE;
```

---

# 🧠 1️⃣ `unnest($1::int[])`

```sql
FROM unnest($1::int[]) AS m(manager_id)
```

### ➜ Ce que ça fait

- `$1` est un **paramètre SQL**
- Il est casté en `int[]`
- `unnest()` transforme un **array** en **plusieurs lignes** d'une table

### Exemple

Si `$1 = ARRAY[10, 20, 30]`

Alors :

```sql
unnest($1::int[])
```

devient :

| manager_id |
| ---------- |
| 10         |
| 20         |
| 30         |

Donc ici :

```sql
AS m(manager_id)
```

- `m` = alias de la table générée
- `manager_id` = nom de la colonne

👉 On vient donc de créer une **table virtuelle des managers**.

---

# 🧠 2️⃣ `JOIN LATERAL`

```sql
JOIN LATERAL (
  ...
) r ON TRUE
```

## 🔥 Le mot clé important ici : `LATERAL`

Un `JOIN LATERAL` signifie :

> La sous-requête peut utiliser les colonnes de la ligne courante de la table précédente.

Ici :

```sql
WHERE r.manager_id = m.manager_id
```

La sous-requête utilise `m.manager_id`.

Sans `LATERAL`, PostgreSQL refuserait.

---

# 🧠 3️⃣ La sous-requête LATERAL

```sql
SELECT r.*
FROM "restaurant" r
WHERE r.manager_id = m.manager_id
ORDER BY r."${orderBy}" ${direction}
OFFSET $3
LIMIT $2
```

Elle est exécutée **pour chaque manager_id issu de unnest**.

Donc si `$1 = [10, 20]`, PostgreSQL fait en interne :

```
Pour manager 10 :
   SELECT restaurants WHERE manager_id = 10 LIMIT/OFFSET

Pour manager 20 :
   SELECT restaurants WHERE manager_id = 20 LIMIT/OFFSET
```

⚠️ Important :

Le `LIMIT` et `OFFSET` sont appliqués **par manager**, pas globalement.

---

# 🧠 4️⃣ `ON TRUE`

```sql
ON TRUE
```

Pourquoi ?

Parce que :

- On ne joint pas sur une condition classique
- Toute la logique est déjà dans la sous-requête

C’est l’équivalent d’un :

```sql
CROSS JOIN LATERAL
```

---

# 🧠 5️⃣ Ce que retourne la requête

```sql
SELECT m.manager_id, r.*
```

On récupère :

- Le manager_id issu du tableau
- Toutes les colonnes du restaurant correspondant

---

# 🎯 Résultat final (exemple)

Si :

- `$1 = [10,20]`
- `$2 = 2` (limit)
- `$3 = 0` (offset)

Alors on obtient :

| manager_id | restaurant.id | restaurant.name | ... |
| ---------- | ------------- | --------------- | --- |
| 10         | 101           | A               |     |
| 10         | 102           | B               |     |
| 20         | 205           | C               |     |
| 20         | 206           | D               |     |

👉 **2 restaurants par manager**

---

# 💡 Pourquoi c’est puissant ?

Cette requête permet de faire :

## ✅ Pagination par groupe

Ce que `LIMIT` normal ne sait pas faire.

Un simple :

```sql
SELECT * FROM restaurant
WHERE manager_id IN (...)
LIMIT 10;
```

Donnerait 10 restaurants au total, pas 10 par manager.

---

# 🧠 Mental Model Simplifié

Imagine ce pseudo-code JS :

```js
for (const managerId of managerIds) {
  const restaurants = await db.query(`
    SELECT *
    FROM restaurant
    WHERE manager_id = $managerId
    ORDER BY ...
    LIMIT ...
    OFFSET ...
  `);
}
```

👉 Ta requête SQL fait ça en **une seule requête optimisée**.

---

# ⚠️ Point sécurité important

```sql
ORDER BY r."${orderBy}" ${direction}
```

Si `${orderBy}` et `${direction}` viennent du user → ⚠️ SQL injection possible.

Il faut :

- whitelister les colonnes autorisées
- forcer direction à `ASC` ou `DESC`

---

# 🏆 Résumé technique

Cette requête :

1. Transforme un array de manager_id en lignes (`unnest`)
2. Pour chaque manager :
   - Exécute une sous-requête corrélée (`LATERAL`)
   - Applique tri + pagination

3. Retourne tous les résultats combinés

👉 C’est une technique avancée PostgreSQL pour faire du **"top-N per group with pagination"** proprement.
