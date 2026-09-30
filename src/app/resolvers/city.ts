import { restoDB, weatherAPI } from "../../index";
import { QueryArgs, City, Restaurant, DayForecast } from "../types";

const resolver = {
  restaurants: (
    parent: City,
    { pagination }: QueryArgs
  ): Promise<Restaurant[]> => {
    const restaurants = restoDB.restaurant.findByCity(parent.id, pagination);
    return restaurants;
  },
  forecasts: (parent: City): Promise<DayForecast[]> => {
    return weatherAPI.getForecasts(parent.geopos);
  },
};

export default resolver;
