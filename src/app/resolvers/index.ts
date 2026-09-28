import debug from "debug";
import Query from "./query";
import Restaurant from "./restaurant";
import Manager from "./manager";
import City from "./city";
import Style from "./cooking_style";

const logger = debug("app:resolver");

const resolver = {
  Query,
  Restaurant,
  Manager,
  City,
  Style,
};

logger(resolver);

export default resolver;
