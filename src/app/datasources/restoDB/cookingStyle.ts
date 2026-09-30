import CoreDatamapper from "./coreDataMapper";
import { DBConfig, CookingStyle as ICookingStyle } from "../../types";
import DataLoader from "dataloader";

class CookingStyle extends CoreDatamapper<ICookingStyle> {
  tableName = "cooking_style";
  defaultOrderBy = "label";
  findByRestaurantLoader: DataLoader<number, ICookingStyle[] | null>;

  constructor(options: DBConfig) {
    super(options);
    this.findByRestaurantLoader = new DataLoader(
      this.batchFindByRestaurant.bind(this),
    );
  }

  private async batchFindByRestaurant(
    keys: readonly number[],
  ): Promise<ICookingStyle[][]> {
    const preparedQuery = {
      text: `
        SELECT rcs.restaurant_id, c.*
        FROM unnest($1::int[]) AS rcs(restaurant_id)
        JOIN LATERAL (
          SELECT c.*
          FROM cooking_style c
          JOIN restaurant_has_cooking_style rhcs
            ON c.id = rhcs.cooking_style_id
          WHERE rhcs.restaurant_id = rcs.restaurant_id
        ) c ON TRUE;`,
      values: [keys],
    };
    const results = await this.client.query(preparedQuery);

    return keys.map(restaurantId =>
      results.rows.filter(
        cookingStyle => cookingStyle.restaurant_id === restaurantId,
      ),
    );
  }

  async findByRestaurant(restaurant_id: number) {
    return this.findByRestaurantLoader.load(restaurant_id);
  }

  async associateWithCookingStyle(
    restaurantId: number,
    cookingStyleId: number,
  ) {
    const preparedQuery = {
      text: `INSERT INTO "restaurant_has_cooking_style" ("restaurant_id", "cooking_style_id") VALUES ($1, $2)`,
      values: [restaurantId, cookingStyleId],
    };
    await this.client.query(preparedQuery);
    const preparedQuery2 = {
      text: 'SELECT * FROM "restaurant" WHERE id = $1',
      values: [restaurantId],
    };
    const result = await this.client.query(preparedQuery2);
    return result.rows[0];
  }

  async dissociateFromCookingStyle(
    restaurantId: number,
    cookingStyleId: number,
  ) {
    const preparedQuery = {
      text: `DELETE FROM "restaurant_has_cooking_style" WHERE "restaurant_id" = $1 AND "cooking_style_id"=$2`,
      values: [restaurantId, cookingStyleId],
    };
    await this.client.query(preparedQuery);
    const preparedQuery2 = {
      text: 'SELECT * FROM "restaurant" WHERE id = $1',
      values: [restaurantId],
    };
    const result = await this.client.query(preparedQuery2);
    return result.rows[0];
  }
}

export default CookingStyle;
