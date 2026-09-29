# Challenge jour 2

Avant tout, Pensez à vous inscrire sur tomorrow.io pour obtenir une clef d'api si vous voulez pouvoir récupérer la météo des villes.

## 🧟 Finir les mutations

mettre en place les schemas manquants :

- ds `mutation.gql`
  - createCity, updateCity, deleteCity
  - createRestaurant, updateRestaurant, deleteRestaurant
  - createCookingStyle, updateCookingStyle, deleteCookingStyle
- ds `city.gql`:
  - input CreateCity, input UpdateCity, input Geopos
- ds `restaurant.gql`:
  - input CreateRestaurant, input UpdateRestaurant
- ds `cookingStyle.gql`:
  - input CreateCookingStyle, input UpdateCookingStyle

mettre en place les resolvers correspondant dans mutation.ts

dans notre class CoreDataMapper, implementer les methodes update (en prenant en modèle la méthode create) et delete.

## 🌵 BONUS qui pique

Mettre en place de la pagination

- sur les requetes contenues dans le schema Query
- et si possible sur toutes les propriétés renvoyant un tableau (sauf cookingStyles qui à une longueur max de 2)

Pour ça, il va falloir modifier les schémas et ajouter la possibilité de transmettre un objet pagination.

Cet objet pourrait avoir 4 propriétés :

- limit (le nombre de résultats souhaités)
- offset (le nombre de résultats ignorés)
- orderBy (la colonne de tri)
- direction (l'ordre des résultats)

Il faut ensuite modifier les resolvers et le dataMapper pour que la pagination soit prise en compte.
