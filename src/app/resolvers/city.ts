import { restoDB, weatherAPI } from "../../index";
import { City, DayForecast, Restaurant } from "../types";

const resolver = {
  restaurants: (parent: City): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByCity(parent.id);
    return restaurants;
  },
  forecasts: (parent: City): Promise<DayForecast[]> => {
    return weatherAPI.getForecasts(parent.geopos);
  },
};

export default resolver;
