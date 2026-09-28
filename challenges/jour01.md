# Challenge jour 1

## Docker

Mettre en place le nécessaire pour avoir un environnement de dev avec docker :

- un service oresto-db basé sur l'image `postgres:latest`
  - Le container doit executer les fichiers SQL du dossier `./data` à sa création
  - Le données doivent être persistées dans un dossier local `./pg-data`
- un service oresto-gql-api basé sur l'image `node:22-alpine`
  - On souhaite que le serveur se relance dès qu'on édite du code. On peut par exemple mapper le dossier `./src` sur un dossier du container
- un service adminer

## Schema et Resolvers

- Créer les schemas manquants (`City` et `CookingStyle`) - On oublie pas de les ajouter au fichier `index.ts` afin qu'il soient transmis au serveur
- Modifier le shcéma des restaurants pour qu'on puisse récupérer sa ville et ses styles culinaires
- Ajouter les nouvelles requêtes possibles au schéma `Query`
  - Cities
  - City(id)
  - CookingStyles
  - CookingStyle(id)
- Créer tous les resolvers manquants dans leur module dédié - On oublie pas de les ajouter au fichier `index.ts` afin qu'il soient transmis au serveur

A la fin, je voudrais pouvoir effectuer ces queries :

- managers
- manager(id)
- restaurants
- restaurant(id)
- cities
- city(id)
- cookingStyles
- cookingStyle(id)

avec toutes les associations prévues :

- les restaurants d'une ville et la ville d'un restaurant
- le manager d'un restaurant et les restaurants d'un manager
- Les styles culinaires d'un restaurant
- les restaurants servant un style culinaire.

## Bonus

Ça serait sympa si on avait des types dédiés pour les emails des managers, les code postaux des villes, les timestamps...

[La doc](https://www.apollographql.com/docs/apollo-server/schema/custom-scalars) qui explique comment créer un type de données custom, vous en aurez besoin pour les codes postaux.

Pour les autres types (EmailAddress et DateTime), utiliser [ce module](https://www.npmjs.com/package/graphql-scalars).

### Aide

Regex CP
^\d{5}$
