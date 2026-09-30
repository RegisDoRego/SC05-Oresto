# Couplage et injection de dépendances

## Objectifs

Un code faiblement couplé se teste, se modifie et se remplace pièce par pièce : l'injection de dépendances est la technique qui le permet. Tous les exemples sont en JavaScript moderne (modules ES, classes, async/await).

À la fin de cette fiche, savoir :

- expliquer ce qu'est le couplage et reconnaître un couplage fort dans du code ;
- énoncer le principe d'inversion des dépendances (le D de SOLID) ;
- injecter une dépendance par le constructeur, une propriété, un paramètre ou une fonction fabrique ;
- remplacer une dépendance par un faux objet dans un test unitaire.

Pour le titre CDA, ces notions servent directement à concevoir une application en couches et à la couvrir par des tests unitaires.

## Le couplage

Le couplage mesure à quel point un module dépend des détails d'un autre : plus il en sait sur lui, plus il casse quand l'autre change. On vise un couplage faible entre modules et une cohésion forte à l'intérieur de chacun (un module, une responsabilité).

| Critère                  | Couplage fort                                         | Couplage faible                         |
| ------------------------ | ----------------------------------------------------- | --------------------------------------- |
| Ce que le module connaît | La classe concrète, sa construction, sa configuration | Un contrat : les méthodes qu'il appelle |
| Qui crée la dépendance   | Le module lui-même (`new`, `import` direct)           | Un tiers, qui la lui fournit            |
| Changer d'implémentation | Modifier le module                                    | Fournir un autre objet                  |
| Tester le module seul    | Difficile, souvent impossible                         | Simple, avec un faux objet              |

En JavaScript, importer un module concret dans le code métier est déjà un couplage fort : l'implémentation est figée à l'écriture du code.

Signes d'alerte :

- des `new MySqlRepository()`, `new SmtpMailer()` au cœur de la logique métier ;
- un test unitaire qui a besoin d'une vraie base, du réseau, du disque ou de l'heure réelle ;
- une modification dans un fichier qui en casse plusieurs autres ;
- des appels directs à `Date.now()`, `Math.random()`, `process.env` ou `fetch` au milieu du métier.

## Le principe d'inversion des dépendances (DIP)

Le métier ne doit pas dépendre de l'infrastructure : les deux dépendent d'une abstraction commune. C'est le D de SOLID, formulé par Robert C. Martin en deux règles :

1. Les modules de haut niveau ne dépendent pas des modules de bas niveau. Les deux dépendent d'abstractions.
2. Les abstractions ne dépendent pas des détails. Les détails dépendent des abstractions.

Haut niveau = les règles métier (valider et passer une commande). Bas niveau = les détails techniques (MySQL, SMTP, une API HTTP, le système de fichiers).

&#91;embedded content: DIP : sens des dépendances avant et après\]

Avant, le métier pointe vers MySQL. Après, le métier et MySQL pointent tous les deux vers le contrat : la flèche du bas s'est inversée.

JavaScript n'a pas de mot-clé `interface` : l'abstraction est un contrat implicite (duck typing) que l'on documente en JSDoc. En TypeScript, on l'écrit avec une vraie `interface`.

```js
/**
 * Contrat attendu par le métier.
 * @typedef {Object} OrderRepository
 * @property {(order: Order) => Promise<void>} save
 */
```

## L'injection de dépendances (DI)

Injecter une dépendance, c'est la fournir à un objet depuis l'extérieur au lieu de le laisser la créer ou l'importer lui-même. C'est la technique qui met le DIP en pratique.

| Terme                       | Nature                 | En une phrase                                                   |
| --------------------------- | ---------------------- | --------------------------------------------------------------- |
| DIP                         | Principe de conception | Dépendre d'abstractions, pas de détails                         |
| IoC (inversion de contrôle) | Idée générale          | Un tiers pilote la création des objets, plus le module lui-même |
| DI                          | Technique              | Passer ses dépendances à un objet                               |
| Conteneur DI                | Outil                  | Bibliothèque qui construit et relie les objets automatiquement  |

### 1. Par le constructeur (à privilégier)

Les dépendances obligatoires sont visibles dans la signature et l'objet est complet dès sa création.

```js
export class OrderService {
  constructor(repository, mailer) {
    this.repository = repository;
    this.mailer = mailer;
  }
}
```

### 2. Par une propriété ou un setter

Réservée aux dépendances optionnelles. Risque : utiliser l'objet avant l'injection.

```js
export class ReportService {
  logger = console; // valeur par défaut

  setLogger(logger) {
    this.logger = logger;
  }
}
```

### 3. Par un paramètre de méthode

Quand la dépendance ne sert qu'à une seule opération.

```js
export async function exportOrders(orders, writer) {
  for (const order of orders) {
    await writer.write(`${order.id};${order.total}\n`);
  }
}
```

### 4. Par une fonction fabrique (très courant en JavaScript)

Sans classe : les dépendances sont capturées par la fermeture (closure). La déstructuration rend l'ordre des arguments sans importance.

```js
export function createOrderService({ repository, mailer }) {
  return {
    async placeOrder(order) {
      await repository.save(order);
      await mailer.send(order.customerEmail, "Commande confirmée");
    },
  };
}
```

## Exemple complet : avant / après

Le même service de commande, d'abord soudé à MySQL et à un vrai serveur SMTP, puis découplé et testé sans base ni réseau. Projet en modules ES (`"type": "module"` dans `package.json`).

### Avant : couplage fort

```js
// orderService.js
import { MySqlOrderRepository } from "./mySqlOrderRepository.js";
import { SmtpMailer } from "./smtpMailer.js";

export class OrderService {
  constructor() {
    this.repository = new MySqlOrderRepository("mysql://prod-db");
    this.mailer = new SmtpMailer("smtp.entreprise.fr");
  }

  async placeOrder(order) {
    if (order.items.length === 0) {
      throw new Error("Commande vide");
    }
    await this.repository.save(order);
    await this.mailer.send(order.customerEmail, "Commande confirmée");
  }
}
```

Problèmes : tester `placeOrder` écrit dans la base de production et envoie un vrai e-mail. Passer à PostgreSQL oblige à modifier le service métier. La configuration est codée en dur.

### Après : dépendances injectées

```js
// orderService.js : aucune classe concrète importée
export class OrderService {
  /**
   * @param {{ save(order): Promise<void> }} repository
   * @param {{ send(to, subject): Promise<void> }} mailer
   */
  constructor(repository, mailer) {
    this.repository = repository;
    this.mailer = mailer;
  }

  async placeOrder(order) {
    if (order.items.length === 0) {
      throw new Error("Commande vide");
    }
    await this.repository.save(order);
    await this.mailer.send(order.customerEmail, "Commande confirmée");
  }
}
```

La composition root est le seul endroit qui connaît les implémentations concrètes et la configuration :

```js
// main.js
import { OrderService } from "./orderService.js";
import { MySqlOrderRepository } from "./mySqlOrderRepository.js";
import { SmtpMailer } from "./smtpMailer.js";

const repository = new MySqlOrderRepository(process.env.DATABASE_URL);
const mailer = new SmtpMailer(process.env.SMTP_HOST);
export const orderService = new OrderService(repository, mailer);
```

### Le test unitaire

Des faux objets en mémoire remplacent la base et le serveur mail. Le lanceur intégré à Node.js suffit : `node --test`, sans rien installer.

```js
// orderService.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { OrderService } from "./orderService.js";

function createFakes() {
  const saved = [];
  const sent = [];
  const repository = {
    save: async order => {
      saved.push(order);
    },
  };
  const mailer = {
    send: async (to, subject) => {
      sent.push({ to, subject });
    },
  };
  return { repository, mailer, saved, sent };
}

test("enregistre la commande et envoie une confirmation", async () => {
  const { repository, mailer, saved, sent } = createFakes();
  const service = new OrderService(repository, mailer);
  const order = { items: ["livre"], customerEmail: "lea@test.fr" };

  await service.placeOrder(order);

  assert.deepEqual(saved, [order]);
  assert.deepEqual(sent, [
    { to: "lea@test.fr", subject: "Commande confirmée" },
  ]);
});

test("refuse une commande vide sans rien enregistrer", async () => {
  const { repository, mailer, saved } = createFakes();
  const service = new OrderService(repository, mailer);

  await assert.rejects(
    service.placeOrder({ items: [], customerEmail: "x@test.fr" }),
    /Commande vide/,
  );
  assert.equal(saved.length, 0);
});
```

Même principe avec Jest ou Vitest : `jest.fn()` ou `vi.fn()` remplacent les fonctions écrites à la main.

| Critère                                      | Avant                      | Après                                          |
| -------------------------------------------- | -------------------------- | ---------------------------------------------- |
| Classes concrètes connues par `OrderService` | 2                          | 0                                              |
| Test sans base ni SMTP                       | Impossible                 | Oui, en mémoire                                |
| Passer à PostgreSQL                          | Modifier le service métier | Modifier `main.js` seulement                   |
| Configuration                                | Codée en dur               | Variables d'environnement, lues dans `main.js` |

## Les conteneurs d'injection

Un conteneur construit et relie les objets à votre place : utile quand le graphe de dépendances grossit, superflu sur un petit projet. Pour débuter, une composition root écrite à la main comme `main.js` suffit.

| Outil       | Contexte                                 | Style d'injection                                      |
| ----------- | ---------------------------------------- | ------------------------------------------------------ |
| NestJS      | Framework back-end Node.js en TypeScript | Décorateur `@Injectable()`, injection par constructeur |
| Angular     | Framework front-end                      | Par constructeur ou avec la fonction `inject()`        |
| Awilix      | Bibliothèque Node.js, JavaScript pur     | Enregistrement par nom, sans décorateurs               |
| InversifyJS | Bibliothèque TypeScript                  | Décorateurs et identifiants de liaison                 |
| tsyringe    | Bibliothèque TypeScript                  | Décorateurs légers                                     |

Exemple avec Awilix en mode `CLASSIC`, qui fait correspondre les noms des paramètres du constructeur aux noms enregistrés :

```js
// main.js
import { createContainer, asClass, asValue, InjectionMode } from "awilix";

const container = createContainer({ injectionMode: InjectionMode.CLASSIC });

container.register({
  databaseUrl: asValue(process.env.DATABASE_URL),
  smtpHost: asValue(process.env.SMTP_HOST),
  repository: asClass(MySqlOrderRepository).singleton(), // constructor(databaseUrl)
  mailer: asClass(SmtpMailer).singleton(), // constructor(smtpHost)
  orderService: asClass(OrderService), // constructor(repository, mailer)
});

const orderService = container.resolve("orderService");
```

Le mode par défaut d'Awilix (`PROXY`) passe plutôt un seul objet au constructeur : `constructor({ repository, mailer })`.

| Durée de vie | Une instance...          | Exemple typique                   |
| ------------ | ------------------------ | --------------------------------- |
| Singleton    | pour toute l'application | Pool de connexions, configuration |
| Scoped       | par requête HTTP         | Utilisateur connecté, transaction |
| Transient    | à chaque résolution      | Objet léger sans état             |

Règle : un singleton ne doit jamais dépendre d'un objet scoped, sinon il garde les données de la première requête pour toutes les suivantes.

## Pièges et anti-patterns

L'injection ne découple que si le métier ignore vraiment les implémentations concrètes. Les erreurs les plus fréquentes :

| Piège                         | Symptôme dans le code                                                     | Correction                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Service Locator               | Le service appelle lui-même `container.resolve('mailer')`                 | Recevoir les dépendances par le constructeur ; le conteneur reste dans `main.js`           |
| Injecter le conteneur entier  | `constructor(container)`                                                  | Injecter seulement ce qui sert                                                             |
| Import concret dans le métier | `import db from './db.js'` dans un service                                | Passer `db` en paramètre ; seul `main.js` importe les implémentations                      |
| Dépendances cachées           | `Date.now()`, `Math.random()`, `process.env`, `fetch` au milieu du métier | Injecter une horloge, un générateur, la configuration, un client HTTP                      |
| Constructeur obèse            | Plus de 4 ou 5 dépendances                                                | La classe fait trop de choses : la découper                                                |
| Abstraction partout           | Un contrat pour chaque fonction utilitaire pure et stable                 | N'abstraire que ce qui varie ou gêne les tests : entrées/sorties, réseau, temps, aléatoire |
| Dépendance circulaire         | A a besoin de B qui a besoin de A                                         | Revoir le découpage, extraire la partie commune dans un troisième module                   |

## À retenir et exercice

Une classe métier reçoit ce dont elle a besoin, elle ne va pas le chercher.

- Couplage faible et cohésion forte donnent un code facile à tester et à faire évoluer.
- DIP : le métier dépend d'abstractions, l'infrastructure s'y conforme.
- DI : fournir les dépendances depuis l'extérieur, par défaut par le constructeur.
- Un seul endroit, la composition root, connaît les classes concrètes et la configuration.
- Un conteneur est un confort, pas une obligation.

### Checklist avant de rendre du code

- [ ] Aucun `new` d'une classe d'infrastructure dans le code métier
- [ ] Aucun import d'implémentation concrète (base, SMTP, HTTP, fichiers) dans les services métier
- [ ] Horloge, aléatoire et configuration injectés
- [ ] Chaque service testable sans base, réseau ni disque
- [ ] 4 ou 5 dépendances au plus par constructeur

### Exercice : découpler `InvoiceService`

```js
// invoiceService.js
import fs from "node:fs/promises";

export class InvoiceService {
  async createInvoice(customer, amount) {
    const invoice = {
      id: Math.random().toString(36).slice(2),
      customer,
      amount,
      date: new Date().toISOString(),
    };
    await fs.writeFile(
      `./invoices/${invoice.id}.json`,
      JSON.stringify(invoice),
    );
    return invoice;
  }
}
```

1. Repérer les dépendances cachées de `createInvoice` (il y en a trois).
2. Les injecter par le constructeur, en définissant pour chacune le contrat attendu en JSDoc.
3. Écrire la composition root `main.js` avec les vraies implémentations.
4. Écrire un test `node:test` qui vérifie l'identifiant, la date et le contenu enregistré, sans toucher au disque.
5. Bonus : réécrire le service sous forme de fonction fabrique `createInvoiceService({ ... })`.
