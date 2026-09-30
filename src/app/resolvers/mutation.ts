import {
  City,
  Restaurant,
  CookingStyle,
  Manager,
  MutationArgs,
  ContextValue,
} from "../types";

const resolver = {
  createManager: (
    _: undefined,
    { data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager | null> => {
    const newManager = dataSources.restoDB.manager.create(data);
    return newManager;
  },
  updateManager: (
    _: undefined,
    { id, data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<Manager> => {
    const updatedManager = dataSources.restoDB.manager.update(id, data);
    return updatedManager;
  },

  deleteManager: (
    _: undefined,
    { id }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<boolean> => {
    const isDeleted = dataSources.restoDB.manager.delete(id);
    return isDeleted;
  },

  createCity: (
    _: undefined,
    { data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<City | null> => {
    const newCity = dataSources.restoDB.city.create(data);
    return newCity;
  },
  updateCity: (
    _: undefined,
    { id, data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<City> => {
    const updatedCity = dataSources.restoDB.city.update(id, data);
    return updatedCity;
  },
  deleteCity: (
    _: undefined,
    { id }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<boolean> => {
    const isDeleted = dataSources.restoDB.city.delete(id);
    return isDeleted;
  },

  createRestaurant: (
    _: undefined,
    { data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant | null> => {
    const newRestaurant = dataSources.restoDB.restaurant.create(data);
    return newRestaurant;
  },
  updateRestaurant: (
    _: undefined,
    { id, data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant> => {
    const updatedRestaurant = dataSources.restoDB.restaurant.update(id, data);
    return updatedRestaurant;
  },
  deleteRestaurant: (
    _: undefined,
    { id }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<boolean> => {
    const isDeleted = dataSources.restoDB.restaurant.delete(id);
    return isDeleted;
  },

  createCookingStyle: (
    _: undefined,
    { data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle | null> => {
    const newCookingStyle = dataSources.restoDB.cookingStyle.create(data);
    return newCookingStyle;
  },
  updateCookingStyle: (
    _: undefined,
    { id, data }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<CookingStyle> => {
    const updatedCookingStyle = dataSources.restoDB.cookingStyle.update(
      id,
      data,
    );
    return updatedCookingStyle;
  },
  deleteCookingStyle: (
    _: undefined,
    { id }: MutationArgs,
    { dataSources }: ContextValue,
  ): Promise<boolean> => {
    const isDeleted = dataSources.restoDB.cookingStyle.delete(id);
    return isDeleted;
  },
};

export default resolver;
