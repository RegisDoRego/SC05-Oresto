## 🚀 Utiliser `DataLoader` avec Apollo Server

---

### 📦 C’est quoi `DataLoader` ?

`DataLoader` est une **lib JavaScript** créée par l’équipe de Facebook, utilisée pour :

- **Batcher** plusieurs appels de données similaires en un seul,
- **Mettre en cache** les résultats pendant la durée d’une requête GraphQL.

🔁 Il évite les requêtes répétitives du style **"N+1 problem"**, très courant dans GraphQL.

---

### 🤯 Problème typique : N+1 queries

```graphql
query {
  posts {
    title
    author {
      name
    }
  }
}
```

Sans `DataLoader`, si tu as 100 posts, tu risques de faire :

- 1 requête pour les posts,
- **100 requêtes pour les auteurs** (1 par post) ❌

---

### ✅ Avec `DataLoader`, tu peux regrouper ça en **1 seule requête pour tous les auteurs** 👌

---

### 🛠️ Installation

```bash
npm install dataloader
```

---

### 🔧 Exemple de base

```js
const DataLoader = require("dataloader");

// Crée un DataLoader qui charge des utilisateurs par lots
const userLoader = new DataLoader(async ids => {
  const users = await db.users.findMany({ where: { id: { in: ids } } });
  // important : renvoyer les résultats dans le même ordre que les `ids`
  return ids.map(id => users.find(user => user.id === id));
});
```

---

### 📦 Intégration dans Apollo (`context`)

```js
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: () => ({
    userLoader: new DataLoader(batchGetUsers),
  }),
});
```

Tu crées un nouveau loader **à chaque requête**, pour éviter que le cache persiste entre les appels.

---

### 🔍 Utilisation dans un resolver

```js
Post: {
  author: (parent, _, context) => {
    // parent.authorId est l’ID de l’auteur
    return context.userLoader.load(parent.authorId);
  };
}
```

---

### 📌 Résumé du fonctionnement

| Étape              | Ce qui se passe                                                        |
| ------------------ | ---------------------------------------------------------------------- |
| `.load(id)`        | Met en file d’attente une demande                                      |
| En fin d'exécution | Toutes les demandes `.load()` sont regroupées                          |
| `batchFn([ids])`   | Est appelée une seule fois avec tous les `ids`                         |
| Résultats en cache | Si `.load()` est rappelé avec le même ID, il est servi depuis le cache |

---

### ⚙️ Exemple d'utilisation avancée avec plusieurs types de loaders

```js
context: () => ({
  loaders: {
    user: new DataLoader(batchGetUsers),
    commentsByPostId: new DataLoader(batchGetCommentsByPostIds),
  },
});
```

Et dans les resolvers :

```js
Post: {
  comments: (post, _, { loaders }) => loaders.commentsByPostId.load(post.id);
}
```

---

### ⚠️ Pièges à éviter

- Ne pas partager un même loader entre plusieurs requêtes (risque de fuite de cache)
- Ne pas oublier d’**aligner l’ordre** des résultats avec l’ordre des `ids`
- Ne pas utiliser `await` dans une boucle `.load()` (utiliser `Promise.all`)

---

### ✅ Bonnes pratiques

- Crée tes DataLoaders **dans le `context`**
- Utilise `.loadMany()` si tu as plusieurs IDs
- Combine avec Prisma, Sequelize, Mongoose ou autres ORM (ou du bon vieux SQL, pour encore plus de puissance)
