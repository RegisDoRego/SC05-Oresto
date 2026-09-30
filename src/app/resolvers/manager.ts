import { ContextValue, QueryArgs, Manager, Restaurant } from "../types";

const resolver = {
  restaurants: (
    parent: Manager,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant[]> => {
    const restaurants = dataSources.restoDB.restaurant.findByManager(
      parent.id,
      pagination,
    );
    return restaurants;
  },
};

export default resolver;
