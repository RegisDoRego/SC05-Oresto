import {
  ContextValue,
  QueryArgs,
  City,
  Restaurant,
  DayForecast,
} from "../types";

const resolver = {
  restaurants: (
    parent: City,
    { pagination }: QueryArgs,
    { dataSources }: ContextValue,
  ): Promise<Restaurant[]> => {
    const restaurants = dataSources.restoDB.restaurant.findByCity(
      parent.id,
      pagination,
    );
    return restaurants;
  },
  forecasts: (
    parent: City,
    _: undefined,
    { dataSources }: ContextValue,
  ): Promise<DayForecast[]> => {
    return dataSources.weatherAPI.getForecasts(parent.geopos);
  },
};

export default resolver;
