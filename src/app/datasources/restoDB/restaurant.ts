import CoreDatamapper from "./coreDataMapper";
import { Restaurant as IRestaurant } from "../../types";

class Restaurant extends CoreDatamapper<IRestaurant> {
  tableName = "restaurant";

  async findByManager(managerId: number): Promise<IRestaurant[]> {
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE manager_id = $1`,
      values: [managerId],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }

  async findByCity(cityId: number): Promise<IRestaurant[]> {
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE city_id = $1`,
      values: [cityId],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }

  async findByCookingStyle(cookingStyleId: number): Promise<IRestaurant[]> {
    const preparedQuery = {
      text: `SELECT r.* FROM "${this.tableName}" r
      JOIN restaurant_has_cooking_style rcs ON rcs.restaurant_id = r.id
      WHERE rcs.cooking_style_id = $1`,
      values: [cookingStyleId],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }
}

export default Restaurant;
