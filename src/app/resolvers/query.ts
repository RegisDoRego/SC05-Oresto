import { restoDB } from "../../index";
import { City, CookingStyle, Manager, QueryArgs, Restaurant } from "../types";

const resolver = {
  managers: (_: undefined, { pagination }: QueryArgs): Promise<Manager[]> => {
    const managers = restoDB.manager.findAll(pagination);
    return managers;
  },
  manager: async (_: undefined, { id }: QueryArgs): Promise<Manager | null> => {
    const manager = await restoDB.manager.findByPk(id);
    return manager;
  },
  restaurants: (
    _: undefined,
    { pagination }: QueryArgs
  ): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findAll(pagination);
    return restaurants;
  },
  restaurant: async (
    _: undefined,
    { id }: QueryArgs
  ): Promise<Restaurant | null> => {
    const restaurant = await restoDB.restaurant.findByPk(id);
    return restaurant;
  },
  cities: (_: undefined, { pagination }: QueryArgs): Promise<City[]> => {
    const cities = restoDB.city.findAll(pagination);
    return cities;
  },
  city: async (_: undefined, { id }: QueryArgs): Promise<City | null> => {
    const city = await restoDB.city.findByPk(id);
    return city;
  },
  cookingStyles: (
    _: undefined,
    { pagination }: QueryArgs
  ): Promise<CookingStyle[]> => {
    const cities = restoDB.cookingStyle.findAll(pagination);
    return cities;
  },
  cookingStyle: async (
    _: undefined,
    { id }: QueryArgs
  ): Promise<CookingStyle | null> => {
    const cookingStyle = await restoDB.cookingStyle.findByPk(id);
    return cookingStyle;
  },
};

export default resolver;
