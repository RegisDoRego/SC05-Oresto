import { restoDB } from "../../index";
import { Manager, MutationArgs, Restaurant, CookingStyle, City } from "../types";

const resolver = {
  createManager: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<Manager | null> => {
    const newManager = restoDB.manager.create(data);
    return newManager;
  },
  updateManager: (
    _: undefined,
    { id, data }: MutationArgs,
  ): Promise<Manager | null> => {
    const updatedManager = restoDB.manager.update(id, data);
    return updatedManager;
  },
  deleteManager: (_: undefined, { id }: MutationArgs): Promise<Boolean> => {
    const isDeleted = restoDB.manager.delete(id);
    return isDeleted;
  },

  createCookingStyle: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<CookingStyle | null> => {
    const newCookingStyle = restoDB.cookingStyle.create(data);
    return newCookingStyle;
  },
  updateCookingStyle: (
    _: undefined,
    { id, data }: MutationArgs,
  ): Promise<CookingStyle | null> => {
    const updatedCookingStyle = restoDB.cookingStyle.update(id, data);
    return updatedCookingStyle;
  },
  deleteCookingStyle: (_: undefined, { id }: MutationArgs): Promise<Boolean> => {
    const isDeleted = restoDB.cookingStyle.delete(id);
    return isDeleted;
  },

  createCity: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<City | null> => {
    const newCity = restoDB.city.create(data);
    return newCity;
  },
  updateCity: (
    _: undefined,
    { id, data }: MutationArgs,
  ): Promise<City | null> => {
    const updatedCity = restoDB.city.update(id, data);
    return updatedCity;
  },
  deleteCity: (_: undefined, { id }: MutationArgs): Promise<Boolean> => {
    const isDeleted = restoDB.city.delete(id);
    return isDeleted;
  },

  createRestaurant: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<Restaurant | null> => {
    const newRestaurant = restoDB.restaurant.create(data);
    return newRestaurant;
  },
  updateRestaurant: (
    _: undefined,
    { id, data }: MutationArgs,
  ): Promise<Restaurant | null> => {
    const updatedRestaurant = restoDB.restaurant.update(id, data);
    return updatedRestaurant;
  },
  deleteRestaurant: (_: undefined, { id }: MutationArgs): Promise<Boolean> => {
    const isDeleted = restoDB.restaurant.delete(id);
    return isDeleted;
  },  
};

export default resolver;
