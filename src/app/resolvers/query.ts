import {
  ContextValue,
  City,
  CookingStyle,
  Manager,
  QueryArgs,
  Restaurant,
} from "../types";
import withNotFound from "./errors/notFound";

const resolver = {
  managers: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager[]> => dataSources.restoDB.manager.findAll(pagination),

  manager: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager | null> =>
    dataSources.restoDB.manager
      .findByPk(id)
      .then(manager => withNotFound(manager, "Manager")),

  restaurants: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant[]> =>
    dataSources.restoDB.restaurant.findAll(pagination),

  restaurant: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant | null> =>
    dataSources.restoDB.restaurant
      .findByPk(id)
      .then(restaurant => withNotFound(restaurant, "Restaurant")),

  cities: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<City[]> => dataSources.restoDB.city.findAll(pagination),

  city: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<City | null> =>
    dataSources.restoDB.city
      .findByPk(id)
      .then(city => withNotFound(city, "City")),

  cookingStyles: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle[]> =>
    dataSources.restoDB.cookingStyle.findAll(pagination),

  cookingStyle: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle | null> =>
    dataSources.restoDB.cookingStyle
      .findByPk(id)
      .then(cookingStyle => withNotFound(cookingStyle, "Cooking Style")),
};

export default resolver;
