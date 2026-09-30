import { ContextValue, QueryArgs, CookingStyle, Restaurant } from "../types";

const resolver = {
  restaurants: (
    parent: CookingStyle,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant[]> => {
    const restaurants = dataSources.restoDB.restaurant.findByCookingStyle(
      parent.id,
      pagination,
    );
    return restaurants;
  },
};

export default resolver;
