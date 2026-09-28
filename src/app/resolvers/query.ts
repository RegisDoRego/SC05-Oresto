import { restoDB } from "../..";
import { Manager, QueryArgs, Restaurant } from "../types";

const resolver = {
  managers: (): Promise<Manager[]> => {
    const managers = restoDB.manager.findAll();
    return managers;
  },
  manager: (_: undefined, { id }: QueryArgs) => {
    const manager = restoDB.manager.findByPk(id);
    return manager;
  },
  restaurants: (): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findAll();
    return restaurants;
  },
  restaurant: (_: undefined, { id }: QueryArgs) => {
    const restaurant = restoDB.restaurant.findByPk(id);
    return restaurant;
  },
};

export default resolver;
