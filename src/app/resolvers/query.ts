import { restoDB } from "../..";
import { Manager, QueryArgs, Restaurant, City, CookingStyle } from "../types";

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
  cities: (): Promise<City[]> => {
    const cities = restoDB.city.findAll();
    return cities;
  },
  city: (_: undefined, { id }: QueryArgs) => {
    const city = restoDB.city.findByPk(id);
    return city;
  },
  cookingStyles: (): Promise<CookingStyle[]> => {
    const styles = restoDB.cookingStyle.findAll();
    return styles;
  },
  cookingStyle: (_: undefined, { id }: QueryArgs) => {
    const style = restoDB.cookingStyle.findByPk(id);
    return style;
  },
};

export default resolver;
