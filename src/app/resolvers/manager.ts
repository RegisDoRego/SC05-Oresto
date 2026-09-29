import { restoDB } from "../../index";
import { Manager, Restaurant } from "../types";

const resolver = {
  restaurants: (parent: Manager): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByManager(parent.id);
    return restaurants;
  },
};

export default resolver;
