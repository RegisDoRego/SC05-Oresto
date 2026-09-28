import { restoDB } from "../..";
import { Restaurant, City } from "../types";

const resolver = {
  city: (parent: Restaurant): Promise<City | null> => {
    const city = restoDB.city.findByPk(parent.city_id);
    return city;
  },
};

export default resolver;