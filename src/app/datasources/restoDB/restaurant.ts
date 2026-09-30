import CoreDatamapper from "./coreDataMapper";
import { DBConfig, Restaurant as IRestaurant, Pagination } from "../../types";
import DataLoader from "dataloader";

class Restaurant extends CoreDatamapper<IRestaurant> {
  tableName = "restaurant";
  defaultOrderBy = "name";
  findByManagerLoader: DataLoader<
    { managerId: number; pagination: Pagination },
    IRestaurant[]
  >;

  constructor(options: DBConfig) {
    super(options);
    this.findByManagerLoader = new DataLoader(async keys => {
      const managersIds = keys.map(key => key.managerId);
      const { limit, offset, orderBy, direction } =
        this.preparePaginationParams(keys[0].pagination);
      const preparedQuery = {
        text: `SELECT r.*
               FROM UNNEST($1::int[]) AS m(manager_id)
               JOIN LATERAL (
                  SELECT r.*
                  FROM "restaurant" r
                  WHERE r.manager_id = m.manager_id
                  ORDER BY r."${orderBy}" ${direction}
                  LIMIT $2 OFFSET $3
               ) r ON TRUE`,
        values: [managersIds, limit, offset],
      };

      const results = await this.client.query(preparedQuery);

      return managersIds.map(key =>
        results.rows.filter(
          (restaurant: IRestaurant) => restaurant.manager_id === key,
        ),
      );
    });
  }

  async findByManager(managerId: number, pagination: Pagination) {
    return this.findByManagerLoader.load({ managerId, pagination });
  }

  async findByCity(cityId: number, pagination: Pagination) {
    const { limit, offset, orderBy, direction } =
      this.preparePaginationParams(pagination);
    const preparedQuery = {
      text: `SELECT * FROM "${this.tableName}" 
             WHERE city_id = $1 
             ORDER BY ${orderBy} ${direction} 
             LIMIT $2 OFFSET $3`,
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
             WHERE rcs.cooking_style_id = $1 
             ORDER BY ${orderBy} ${direction} 
             LIMIT $2 OFFSET $3`,
      values: [cookingStyleId, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }
}

export default Restaurant;
