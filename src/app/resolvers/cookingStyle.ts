import { restoDB } from "../../index";
import { QueryArgs, CookingStyle, Restaurant } from "../types";

const resolver = {
  restaurants: (
    parent: CookingStyle,
    { pagination }: QueryArgs
  ): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByCookingStyle(
      parent.id,
      pagination
    );
    return restaurants;
  },
};

export default resolver;
