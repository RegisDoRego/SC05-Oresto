import { restoDB } from "../../index";
import { Restaurant, Manager, City, CookingStyle } from "../types";

const resolver = {
  manager: (parent: Restaurant): Promise<Manager | null> => {
    const manager = restoDB.manager.findByPk(parent.manager_id);
    return manager;
  },
  city: (parent: Restaurant): Promise<City | null> => {
    const city = restoDB.city.findByPk(parent.city_id);
    return city;
  },
  cookingStyles: (parent: Restaurant): Promise<CookingStyle[]> => {
    const cookingStyles = restoDB.cookingStyle.findByRestaurant(parent.id);
    return cookingStyles;
  },
};

export default resolver;
