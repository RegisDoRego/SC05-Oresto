## 🌐 Le `context` dans **Apollo Server**

---

### 🧠 C’est quoi le `context` ?

Le **`context`** est un objet créé à **chaque requête** GraphQL.  
Il est accessible **dans tous les resolvers** et permet de **partager des informations globales**, comme :

- L’utilisateur authentifié
- L’accès à la base de données
- Les data sources (API REST, services, etc.)
- Des utilitaires ou fonctions customisées

---

### 🏗️ Comment créer le `context` ?

Le `context` se définit dans la configuration d’Apollo Server :

```js
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: async ({ req }) => {
    // Exemple : extraction d’un token d’auth
    const token = req.headers.authorization || "";
    const user = await getUserFromToken(token);

    return {
      user, // utilisateur connecté
      db, // instance de la base de données
      dataSources: {}, // (optionnel) custom data sources
    };
  },
});
```

---

### 📥 Paramètres de la fonction `context`

```ts
context: ({ req, res, connection }) => { ... }
```

| Paramètre    | Description                                     |
| ------------ | ----------------------------------------------- |
| `req`        | L’objet `Request` HTTP (headers, cookies, etc.) |
| `res`        | L’objet `Response` HTTP                         |
| `connection` | Utilisé pour les WebSockets (abonnements)       |

---

### 🧪 Exemple complet avec authentification

```js
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: async ({ req }) => {
    const token = req.headers.authorization || "";
    const user = await authService.verifyToken(token);

    return {
      user, // disponible dans tous les resolvers
      db, // base de données MongoDB ou autre
    };
  },
});
```

Et dans un resolver :

```js
Query: {
  me: (_, __, context) => {
    if (!context.user) throw new Error("Not authenticated");
    return context.user;
  };
}
```

---

### ⚙️ Utilisation pour les **data sources**

Si tu utilises la propriété `dataSources`, le `context` est automatiquement injecté dans les sources :

```js
const server = new ApolloServer({
  typeDefs,
  resolvers,
  dataSources: () => ({
    usersAPI: new UsersAPI(),
  }),
  context: ({ req }) => {
    const token = req.headers.authorization || "";
    const user = getUserFromToken(token);
    return { user };
  },
});
```

Dans la classe `UsersAPI` (extends `RESTDataSource`), tu peux accéder à `context` via `this.context`.

---

### 🔐 Cas d’usage typiques

| Cas d’usage      | Exemple                                           |
| ---------------- | ------------------------------------------------- |
| Authentification | Récupérer l’utilisateur à partir d’un token       |
| Autorisation     | Vérifier les rôles/permissions dans les resolvers |
| Base de données  | Instancier un ORM (Prisma, Mongoose, etc.)        |
| Services/API     | Partager des data sources personnalisées          |
| Logs, métriques  | Injecter un logger, un ID de requête, etc.        |

---

### ✅ Bonnes pratiques

- Toujours **valider et nettoyer** les données dans le `context`
- Ne pas stocker d’état persistant (il est réinitialisé à chaque requête)
- Utiliser le `context` pour **centraliser** les accès partagés
