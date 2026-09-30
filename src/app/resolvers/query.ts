import {
  ContextValue,
  City,
  CookingStyle,
  Manager,
  QueryArgs,
  Restaurant,
} from "../types";

const resolver = {
  managers: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager[]> => {
    const managers = dataSources.restoDB.manager.findAll(pagination);
    return managers;
  },
  manager: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager | null> => {
    const manager = await dataSources.restoDB.manager.findByPk(id);
    return manager;
  },
  restaurants: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant[]> => {
    const restaurants = dataSources.restoDB.restaurant.findAll(pagination);
    return restaurants;
  },
  restaurant: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant | null> => {
    const restaurant = await dataSources.restoDB.restaurant.findByPk(id);
    return restaurant;
  },
  cities: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<City[]> => {
    const cities = dataSources.restoDB.city.findAll(pagination);
    return cities;
  },
  city: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<City | null> => {
    const city = await dataSources.restoDB.city.findByPk(id);
    return city;
  },
  cookingStyles: (
    _: undefined,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle[]> => {
    const cities = dataSources.restoDB.cookingStyle.findAll(pagination);
    return cities;
  },
  cookingStyle: async (
    _: undefined,
    { id }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle | null> => {
    const cookingStyle = await dataSources.restoDB.cookingStyle.findByPk(id);
    return cookingStyle;
  },
};

export default resolver;
