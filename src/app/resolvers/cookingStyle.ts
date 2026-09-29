import { restoDB } from "../../index";
import { CookingStyle, Restaurant } from "../types";

const resolver = {
  restaurants: (parent: CookingStyle): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByCookingStyle(parent.id);
    return restaurants;
  },
};

export default resolver;
