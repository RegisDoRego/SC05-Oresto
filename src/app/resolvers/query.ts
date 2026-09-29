import { restoDB } from "../../index";
import { City, CookingStyle, Manager, QueryArgs, Restaurant } from "../types";

const resolver = {
  managers: (): Promise<Manager[]> => {
    const managers = restoDB.manager.findAll();
    return managers;
  },
  manager: (_: undefined, { id }: QueryArgs): Promise<Manager | null> => {
    const manager = restoDB.manager.findByPk(id);
    return manager;
  },
  restaurants: (): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findAll();
    return restaurants;
  },
  restaurant: (_: undefined, { id }: QueryArgs): Promise<Restaurant | null> => {
    const restaurant = restoDB.restaurant.findByPk(id);
    return restaurant;
  },
  cities: (): Promise<City[]> => {
    const cities = restoDB.city.findAll();
    return cities;
  },
  city: (_: undefined, { id }: QueryArgs): Promise<City | null> => {
    const city = restoDB.city.findByPk(id);
    return city;
  },
  cookingStyles: (): Promise<CookingStyle[]> => {
    const cities = restoDB.cookingStyle.findAll();
    return cities;
  },
  cookingStyle: (
    _: undefined,
    { id }: QueryArgs
  ): Promise<CookingStyle | null> => {
    const cookingStyle = restoDB.cookingStyle.findByPk(id);
    return cookingStyle;
  },
};

export default resolver;
