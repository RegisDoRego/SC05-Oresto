import { RESTDataSource } from "@apollo/datasource-rest";
import { DayForecast, WeatherCodes } from "../../types";
import weatherCodesJson from "./weatherCodes.json";

const weatherCodes: WeatherCodes = weatherCodesJson;

class WeatherAPI extends RESTDataSource {
  override baseURL = "https://api.tomorrow.io/v4/weather/";

  async getForecasts(geopos: { x: number; y: number }): Promise<DayForecast[]> {
    const params = {
      location: `${geopos.x},${geopos.y}`,
      units: "metric",
      timesteps: "1d",
      apikey: process.env.TOMORROW_API_KEY,
    };

    const data = await this.get("forecast", { params });
    const forecasts = data.timelines.daily.map((day: DayForecast) => {
      return {
        time: day.time,
        temperature: day.values.temperatureAvg,
        precipitationProbability: day.values.precipitationProbabilityAvg,
        weather: weatherCodes[day.values.weatherCodeMax],
      };
    });
    return forecasts;
  }
}

export default WeatherAPI;
