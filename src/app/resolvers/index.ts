import debug from "debug";
import Query from "./query";
import Restaurant from "./restaurant";
import Manager from "./manager";

const logger = debug("app:resolver");

const resolver = {
  Query,
  Restaurant,
  Manager,
};

logger(resolver);

export default resolver;
