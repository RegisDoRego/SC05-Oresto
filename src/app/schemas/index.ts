import debug from "debug";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const logger = debug("app:schema");

const manager = readFileSync(join(__dirname, "manager.gql"), "utf-8");
const restaurant = readFileSync(join(__dirname, "restaurant.gql"), "utf-8");
const city = readFileSync(join(__dirname, "city.gql"), "utf-8");
const cooking_style = readFileSync(join(__dirname, "cooking_style.gql"), "utf-8");

const query = readFileSync(join(__dirname, "query.gql"), "utf-8");

const typeDefs = `
  ${query}
  ${manager}
  ${restaurant}
  ${city}
  ${cooking_style}
`;

logger(typeDefs);

export default typeDefs;
