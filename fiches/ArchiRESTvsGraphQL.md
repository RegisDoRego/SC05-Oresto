# Comparaison entre une API RESTful et une API GraphQL (Apollo)

## Eléments d'architecture

|                    REST 📋                    |    GraphQL 🧬    |
| :-------------------------------------------: | :--------------: |
|      <u>-- **À mettre en place** --</u>       |                  |
|               Connecteur de DB                | Connecteur de DB |
|                     Model                     |      Model       |
|                  Controller                   |     Resolver     |
|                    Logger                     |      Logger      |
|                      JWT                      |       JWT        |
| <u>-- **Généré par le schéma GraphQL** --</u> |                  |
|                  Validation                   |        -         |
|                     Route                     |        -         |
|                  Doc Swagger                  |        -         |
|      <u>-- **Intégré par Apollo** --</u>      |                  |
|                   Exception                   |        -         |
|                 Error Handler                 |        -         |

Le schéma GraphQL centralise beaucoup de fonctionnalités, qui devrait être gérées manuellement par une API RESTful.
