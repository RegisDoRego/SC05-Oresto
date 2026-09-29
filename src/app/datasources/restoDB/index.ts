import City from "./city";
import Restaurant from "./restaurant";
import Manager from "./manager";
import client from "./db/pg";
import { DBConfig } from "../../types";
import CookingStyle from "./cookingStyle";

class RestoDB {
  city;
  restaurant;
  manager;
  cookingStyle;

  constructor(options: DBConfig) {
    options.client = options.client || client;
    this.city = new City(options);
    this.restaurant = new Restaurant(options);
    this.manager = new Manager(options);
    this.cookingStyle = new CookingStyle(options);
  }
}

export default RestoDB;
