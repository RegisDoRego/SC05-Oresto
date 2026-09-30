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
  findByCityLoader: DataLoader<
    { cityId: number; pagination: Pagination },
    IRestaurant[]
  >;
  findByCookingStyleLoader: DataLoader<
    { cookingStyleId: number; pagination: Pagination },
    IRestaurant[]
  >;

  constructor(options: DBConfig) {
    super(options);
    this.findByManagerLoader = new DataLoader(
      this.batchFindByManager.bind(this),
    );
    this.findByCityLoader = new DataLoader(this.batchFindByCity.bind(this));
    this.findByCookingStyleLoader = new DataLoader(
      this.batchFindByCookingStyle.bind(this),
    );
  }

  private async batchFindByManager(
    keys: readonly { managerId: number; pagination: Pagination }[],
  ) {
    const managersIds = keys.map(key => key.managerId);
    const { limit, offset, orderBy, direction } = this.preparePaginationParams(
      keys[0].pagination,
    );
    const preparedQuery = {
      text: `SELECT m.manager_id, r.*
          FROM UNNEST($1::int[]) AS m(manager_id)
          JOIN LATERAL (
              SELECT r.*
              FROM restaurant r
              WHERE r.manager_id = m.manager_id
              ORDER BY r."${orderBy}" ${direction}
              LIMIT $2 OFFSET $3
          ) r ON TRUE`,
      values: [managersIds, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    return managersIds.map(managerId =>
      results.rows.filter(restaurant => restaurant.managerId === managerId),
    );
  }

  private async batchFindByCity(
    keys: readonly { cityId: number; pagination: Pagination }[],
  ): Promise<IRestaurant[][]> {
    const citiesIds = keys.map(key => key.cityId);
    const { limit, offset, orderBy, direction } = this.preparePaginationParams(
      keys[0].pagination,
    );
    const preparedQuery = {
      text: `
      SELECT c.city_id, r.*
      FROM unnest($1::int[]) AS c(city_id)
      JOIN LATERAL (
        SELECT r.*
        FROM "restaurant" r
        WHERE r.city_id = c.city_id
        ORDER BY r."${orderBy}" ${direction}
        OFFSET $3
        LIMIT $2
      ) r ON TRUE;
      `,
      values: [citiesIds, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    return citiesIds.map(cityId =>
      results.rows.filter(restaurant => restaurant.city_id === cityId),
    );
  }

  private async batchFindByCookingStyle(
    keys: readonly { cookingStyleId: number; pagination: Pagination }[],
  ) {
    const cookingStyleIds = keys.map(key => key.cookingStyleId);
    const { limit, offset, orderBy, direction } = this.preparePaginationParams(
      keys[0].pagination,
    );
    const preparedQuery = {
      text: `
      SELECT rcs.cooking_style_id, r.*
      FROM unnest($1::int[]) AS rcs(cooking_style_id)
      JOIN LATERAL (
        SELECT r.*
        FROM restaurant r
        JOIN restaurant_has_cooking_style rhcs
          ON r.id = rhcs.restaurant_id
        WHERE rhcs.cooking_style_id = rcs.cooking_style_id
        ORDER BY "${orderBy}" ${direction}
        OFFSET $3
        LIMIT $2
      ) r ON TRUE;
      `,
      values: [cookingStyleIds, limit, offset],
    };
    const results = await this.client.query(preparedQuery);
    console.log(results.rows);
    return cookingStyleIds.map(key =>
      results.rows.filter(restaurant => restaurant.cooking_style_id === key),
    );
  }

  async findByManager(
    managerId: number,
    pagination: Pagination,
  ): Promise<IRestaurant[]> {
    return this.findByManagerLoader.load({ managerId, pagination });
  }

  async findByCity(
    cityId: number,
    pagination: Pagination,
  ): Promise<IRestaurant[]> {
    return this.findByCityLoader.load({ cityId, pagination });
  }

  async findByCookingStyle(
    cookingStyleId: number,
    pagination: Pagination,
  ): Promise<IRestaurant[]> {
    return this.findByCookingStyleLoader.load({ cookingStyleId, pagination });
  }
}

export default Restaurant;
