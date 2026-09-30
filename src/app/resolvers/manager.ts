import { restoDB } from "../../index";
import { QueryArgs, Manager, Restaurant } from "../types";

const resolver = {
  restaurants: (
    parent: Manager,
    { pagination }: QueryArgs
  ): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByManager(parent.id, pagination);
    return restaurants;
  },
};

export default resolver;
