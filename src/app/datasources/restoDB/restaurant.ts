import CoreDatamapper from "./coreDataMapper";
import { Restaurant as IRestaurant, Pagination } from "../../types";

class Restaurant extends CoreDatamapper<IRestaurant> {
  tableName = "restaurant";
  defaultOrderBy = "name";

  async findByManager(managerId: number, pagination: Pagination) {
    const { limit, offset, orderBy, direction } =
      this.preparePaginationParams(pagination);
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE manager_id = $1 ORDER BY ${orderBy} ${direction} LIMIT $2 OFFSET $3`,
      values: [managerId, limit, offset],
    };

    const results = await this.client.query(preparedQuery);
    return results.rows;
  }

  async findByCity(cityId: number, pagination: Pagination) {
    const { limit, offset, orderBy, direction } =
      this.preparePaginationParams(pagination);
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" WHERE city_id = $1 ORDER BY ${orderBy} ${direction} LIMIT $2 OFFSET $3`,
      values: [cityId, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }

  async findByCookingStyle(cookingStyleId: number, pagination: Pagination) {
    const { limit, offset, orderBy, direction } =
      this.preparePaginationParams(pagination);
    const preparedQuery = {
      text: `SELECT r.* FROM "${this.tableName}" r
      JOIN restaurant_has_cooking_style rcs ON rcs.restaurant_id = r.id
      WHERE rcs.cooking_style_id = $1 ORDER BY ${orderBy} ${direction} LIMIT $2 OFFSET $3`,
      values: [cookingStyleId, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }
}

export default Restaurant;
