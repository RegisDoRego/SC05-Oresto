import { Pool, QueryResult } from "pg";
import RestoDB from "../datasources/restoDB";
import WeatherAPI from "../datasources/weatherAPI";
import { KeyValueCache } from "@apollo/utils.keyvaluecache";

export interface Manager {
  id: number;
  name: string;
  email: string;
  lastname: string;
  firstname: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  terrace: boolean;
  city_id: number;
  manager_id: number;
  cooking_style_id: number;
  created_at: string;
  updated_at: string;
}

export interface City {
  id: number;
  name: string;
  postal_code: string;
  geopos: {
    x: number;
    y: number;
  };
  created_at: string;
  updated_at: string;
}

export interface CookingStyle {
  id: number;
  label: string;
  restaurant_id: number;
  created_at: string;
  updated_at: string;
}

export interface QueryArgs {
  id: number;
  pagination: Pagination;
}

export interface Pagination {
  limit: number;
  offset: number;
  orderBy: string;
  direction: string;
}

export interface MutationArgs {
  id: number;
  restaurantId: number;
  cookingStyleId: number;
  data: City | Restaurant | CookingStyle | Manager;
}

export interface DatabaseClient {
  originalClient: Pool;
  query(query: { text: string; values?: unknown[] }): Promise<QueryResult>;
}

export interface DBConfig {
  client?: DatabaseClient;
  cache: KeyValueCache;
}

export interface WeatherCodes {
  [code: string]: string;
}

export interface DayForecast {
  time: string;
  values: {
    temperatureAvg: number;
    precipitationProbabilityAvg: number;
    weatherCodeMax: number;
  };
}

export interface ContextValue {
  dataSources: {
    restoDB: RestoDB;
    weatherAPI: WeatherAPI;
  };
}
