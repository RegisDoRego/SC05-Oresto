import {
  Restaurant,
  Manager,
  City,
  CookingStyle,
  ContextValue,
} from "../types";

const resolver = {
  manager: (
    parent: Restaurant,
    _: undefined,
    { dataSources }: ContextValue,
  ): Promise<Manager | null> => {
    const manager = dataSources.restoDB.manager.findByPk(parent.manager_id);
    return manager;
  },
  city: (
    parent: Restaurant,
    _: undefined,
    { dataSources }: ContextValue,
  ): Promise<City | null> => {
    const city = dataSources.restoDB.city.findByPk(parent.city_id);
    return city;
  },
  cookingStyles: (
    parent: Restaurant,
    _: undefined,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle[] | null> => {
    const cookingStyles = dataSources.restoDB.cookingStyle.findByRestaurant(
      parent.id,
    );
    return cookingStyles;
  },
};

export default resolver;
