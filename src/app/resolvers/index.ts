import Query from "./query";
import Restaurant from "./restaurant";
import Manager from "./manager";
import City from "./city";
import CookingStyle from "./cookingStyle";
import Mutation from "./mutation";
import debug from "debug";

import FrenchPostalCode from "./scalars/frenchPostalCode";
import { EmailAddressResolver, DateTimeResolver } from "graphql-scalars";

const logger = debug("app:resolver");

const resolver = {
  EmailAddress: EmailAddressResolver,
  DateTime: DateTimeResolver,
  FrenchPostalCode,
  Query,
  Mutation,
  Restaurant,
  Manager,
  City,
  CookingStyle,
};

logger(resolver);

export default resolver;
