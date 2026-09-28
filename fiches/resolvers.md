## 🧩 Les **Resolvers** dans **Apollo Server**

### 📌 Qu’est-ce qu’un **resolver** ?

Un **resolver** est une fonction qui **résout** une requête GraphQL. C’est **le lien entre le schéma GraphQL et les données réelles**.  
Chaque champ défini dans un type GraphQL (Query, Mutation, etc.) a potentiellement un resolver associé.

---

### 🛠️ Rôle d’un resolver

Il sert à **retourner les données attendues** pour un champ donné.  
Exemples :

- une requête `getUser(id: ID)` retourne un utilisateur spécifique
- une mutation `addTodo(title: String!)` ajoute une tâche

---

### 🧪 Exemple simple

#### Schéma (`typeDefs`)

```graphql
type Query {
  hello: String
  getUser(id: ID!): User
}

type User {
  id: ID
  name: String
}
```

#### Résolveurs (`resolvers`)

```js
const resolvers = {
  Query: {
    hello: () => "Hello world!",
    getUser: (_, { id }) => users.find(user => user.id === id),
  },
  User: {
    // si on a besoin de formater ou calculer dynamiquement un champ
    name: parent => parent.name.toUpperCase(),
  },
};
```

---

### 🧬 Signature d’un resolver

```ts
(fieldName): (parent, args, context, info) => result
```

| Paramètre | Description                                                                      |
| --------- | -------------------------------------------------------------------------------- |
| `parent`  | Le résultat du parent (utile pour les champs imbriqués)                          |
| `args`    | Les arguments passés dans la requête GraphQL                                     |
| `context` | Objet partagé entre tous les resolvers (ex : utilisateur connecté, DB, cache...) |
| `info`    | Informations sur la requête en cours (AST, type, etc.) – rarement utilisé        |

#### Exemple avec tous les paramètres

```js
getUser: (parent, args, context, info) => {
  console.log(args.id); // ex : "123"
  console.log(context.user); // utilisateur authentifié
  return context.db.users.find(u => u.id === args.id);
};
```

---

### 🧱 Structure typique des resolvers

```js
const resolvers = {
  Query: { ... },
  Mutation: { ... },
  TypeName: {
    fieldName: () => { ... } // champs résolus dynamiquement
  }
};
```

---

### ✅ Bonnes pratiques

- Garder les resolvers **fins** : déléguer la logique métier à des services ou fichiers externes
- Utiliser le `context` pour l’accès à la DB, l’utilisateur, etc.
- Bien typer les arguments si vous utilisez TypeScript
