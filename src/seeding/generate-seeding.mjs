/**
 * Ce fichier sert à générer les données pour alimenter la db du projet O-Resto
 */
import debug from "debug";
import { fakerFR as faker } from "@faker-js/faker";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logger = debug("seeding");

const NB_MANAGERS = 100;
const NB_RESTAURANTS = 500;
const NB_TYPES = 10;
const NB_CITIES = 15; // pas trop de villes sinon ça flood l'api de météo !

const SQL_FILE_PATH = path.join(__dirname, "../../data/seeding.sql");

// Effacer le contenu du fichier si il existe déjà
fs.writeFileSync(SQL_FILE_PATH, "");

function saveQuery(query) {
  fs.appendFileSync(SQL_FILE_PATH, `${query}\n`);
}

function pgQuoteEscape(row) {
  const newRow = {};
  Object.entries(row).forEach(([prop, value]) => {
    if (typeof value !== "string") {
      newRow[prop] = value;
      return;
    }
    newRow[prop] = value.replaceAll("'", "''");
  });
  return newRow;
}

function generateManagers(nbManagers) {
  const managers = [];
  while (managers.length < nbManagers) {
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const manager = {
      firstname,
      lastname,
      email: faker.internet.email({ firstName: firstname, lastName: lastname }),
      password: faker.internet.password(),
    };
    managers.push(manager);
  }
  return managers;
}

async function insertManagers(managers) {
  const managerValues = managers.map(
    manager => `(
      '${manager.firstname}',
      '${manager.lastname}',
      '${manager.email}',
      '${manager.password}'
    )`,
  );

  const queryStr = /* sql */ `
    INSERT INTO "manager"
    ("firstname", "lastname", "email", "password")
    VALUES
    ${managerValues};
  `;
  saveQuery(queryStr);
}

function generateCookingStyles(nbCookingStyles) {
  const cookingStyles = [];
  for (let i = 0; i < nbCookingStyles; i += 1) {
    const cookingStyle = {
      label: faker.food.ethnicCategory(),
    };
    cookingStyles.push(cookingStyle);
  }
  return cookingStyles;
}

async function insertCookingStyles(cookingStyles) {
  const cookingStylesValues = cookingStyles.map(cookingStyle => {
    const newCookingStyle = pgQuoteEscape(cookingStyle);
    return `('${newCookingStyle.label}')`;
  });

  const queryStr = /* sql */ `
    INSERT INTO "cooking_style"
    ("label")
    VALUES
    ${cookingStylesValues};
  `;
  saveQuery(queryStr);
}

async function generateCities(nbCities) {
  const cities = [];
  for (let i = 0; i < nbCities; i += 1) {
    let name = faker.location.city();
    while (cities.find(city => city.name === name)) {
      name = faker.location.city();
    }
    const d1 = faker.number.int({ min: 0, max: 9 });
    const d2 = faker.number.int({ min: 0, max: 9 });
    const d3 = faker.number.int({ min: 0, max: 9 });
    const d4 = faker.number.int({ min: 0, max: 9 });
    const postalCode = `${d1}${d2}${d3}${d4}0`;
    const city = {
      name,
      postal_code: postalCode,
      geopos: faker.location.nearbyGPSCoordinate({
        isMetric: true,
        origin: [46.71109, 1.7191036],
        radius: 500,
      }),
    };
    cities.push(city);
  }
  return cities;
}

async function insertCities(cities) {
  const citiesValues = cities.map(city => {
    const newCity = pgQuoteEscape(city);
    return `(
            '${newCity.name}',
            '${newCity.postal_code}',
            '${newCity.geopos}'
        )`;
  });
  const queryStr = /* sql */ `
    INSERT INTO "city"
    ("name", "postal_code", "geopos")
    VALUES
    ${citiesValues};
  `;
  saveQuery(queryStr);
}

function generateRestaurant(nbResto, managerIds, cityIds) {
  const restaurants = [];
  for (let i = 0; i < nbResto; i += 1) {
    let name = `${faker.food.adjective()} ${faker.food.dish()}`;

    while (restaurants.find(restaurant => restaurant.name === name)) {
      name = `${faker.food.adjective()} ${faker.food.dish()}`;
    }
    const restaurant = {
      name,
      description: faker.food.description(),
      terrace: faker.datatype.boolean(),
      manager_id:
        managerIds[faker.number.int({ min: 0, max: managerIds.length - 1 })],
      city_id: cityIds[faker.number.int({ min: 0, max: cityIds.length - 1 })],
    };

    restaurants.push(restaurant);
  }
  return restaurants;
}

async function insertRestaurant(restaurants) {
  const restaurantValues = restaurants.map(restaurant => {
    const newRestaurant = pgQuoteEscape(restaurant);
    return `(
      '${newRestaurant.name}',
      '${newRestaurant.description}',
      '${newRestaurant.terrace}',
      '${newRestaurant.manager_id}',
      '${newRestaurant.city_id}'
    )`;
  });

  const queryStr = /* sql */ `
    INSERT INTO "restaurant"
    ("name", "description", "terrace", "manager_id", "city_id")
    VALUES
    ${restaurantValues};
  `;
  saveQuery(queryStr);
}

function generateRestaurantHasCS(restaurantIds, cookingStyleIds) {
  const restaurantHasCookingStyles = restaurantIds
    .map(restaurantId => {
      const cookingStyleIdsFree = [...cookingStyleIds];
      const nbRestaurantCookingStyle = faker.number.int({ min: 1, max: 2 });
      const cookingStyles = [];
      for (let i = 0; i < nbRestaurantCookingStyle; i += 1) {
        const randomCookingStyleIndex = faker.number.int(
          cookingStyleIdsFree.length - 1,
        );
        const cookingStyleId = cookingStyleIdsFree.splice(
          randomCookingStyleIndex,
          1,
        )[0];

        cookingStyles.push({
          cookingStyleId,
          restaurantId,
        });
      }
      return cookingStyles;
    })
    .flat();
  return restaurantHasCookingStyles;
}

async function insertRestaurantHasCS(restaurantHasCookingStyles) {
  const restaurantHasCookingStyleValues = restaurantHasCookingStyles.map(
    restaurantHasCookingStyle => `(
             ${restaurantHasCookingStyle.cookingStyleId},
             ${restaurantHasCookingStyle.restaurantId}
         )`,
  );

  const queryStr = /* sql */ `
    INSERT INTO "restaurant_has_cooking_style"
    ("cooking_style_id", "restaurant_id")
    VALUES
    ${restaurantHasCookingStyleValues};
  `;
  saveQuery(queryStr);
}

(async () => {
  /**
   * Générations d'utilisateurs fake
   * Ajout de ces utilisateurs en BDD
   */
  const managers = generateManagers(NB_MANAGERS);
  await insertManagers(managers);
  logger(`${managers.length} managers queries saved`);

  /**
   * Génération des style de cuisine fake
   * Ajout de ces style de cuisine en BDD
   */
  const cookingStyles = generateCookingStyles(NB_TYPES);
  await insertCookingStyles(cookingStyles);
  logger(`${cookingStyles.length} cookingStyles queries saved`);

  /**
   * Génération des villes fake
   * Ajout de ces villes en BDD
   */
  const cities = await generateCities(NB_CITIES);
  await insertCities(cities);
  logger(`${cities.length} cities queries saved`);

  /**
   * Génération des restaurants fake
   * Ajout de ces restaurants dans la BDD
   */
  const restaurants = await generateRestaurant(
    NB_RESTAURANTS,
    managers.map((m, i) => i + 1),
    cities.map((c, i) => i + 1),
  );
  await insertRestaurant(restaurants);
  logger(`${restaurants.length} restaurants queries saved`);

  /**
   * Association des restaurants et des styles de cuisine
   * Ajout de ces associations en BDD
   */
  const restaurantHasCookingStyles = generateRestaurantHasCS(
    restaurants.map((r, i) => i + 1),
    cookingStyles.map((cs, i) => i + 1),
  );
  await insertRestaurantHasCS(restaurantHasCookingStyles);
  logger(
    `${restaurantHasCookingStyles.length} restaurant <> cooking style association queries saved`,
  );
})();
