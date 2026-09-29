import debug from "debug";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import {
  EmailAddressTypeDefinition,
  DateTimeTypeDefinition,
} from "graphql-scalars";

const logger = debug("app:schema");

const manager = readFileSync(join(__dirname, "manager.gql"), "utf-8");
const restaurant = readFileSync(join(__dirname, "restaurant.gql"), "utf-8");
const city = readFileSync(join(__dirname, "city.gql"), "utf-8");
const cookingStyle = readFileSync(join(__dirname, "cookingStyle.gql"), "utf-8");
const query = readFileSync(join(__dirname, "query.gql"), "utf-8");
const scalars = readFileSync(join(__dirname, "scalars.gql"), "utf-8");
const mutation = readFileSync(join(__dirname, "mutation.gql"), "utf-8");

const typeDefs = `
  ${EmailAddressTypeDefinition}
  ${DateTimeTypeDefinition}
  ${manager}
  ${restaurant}
  ${city}
  ${cookingStyle}
  ${query}
  ${scalars}
  ${mutation}
`;

logger(typeDefs);

export default typeDefs;
