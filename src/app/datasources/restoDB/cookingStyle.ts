import CoreDatamapper from "./coreDataMapper";
import { DBConfig, CookingStyle as ICookingStyle } from "../../types";
import DataLoader from "dataloader";

class CookingStyle extends CoreDatamapper<ICookingStyle> {
  tableName = "cooking_style";
  defaultOrderBy = "label";
  findByRestaurantLoader: DataLoader<number, ICookingStyle[] | null>;

  constructor(options: DBConfig) {
    super(options);
    this.findByRestaurantLoader = new DataLoader(async keys => {
      const preparedQuery = {
        text: `SELECT rcs.restaurant_id AS restaurant_id, cs.* FROM "cooking_style" cs
               JOIN restaurant_has_cooking_style rcs ON rcs.cooking_style_id = cs.id
               WHERE rcs.restaurant_id = ANY($1)`,
        values: [keys],
      };
      const results = await this.client.query(preparedQuery);
      return keys.map(key =>
        results.rows.filter(row => row.restaurant_id === key),
      );
    });
  }

  async findByRestaurant(restaurant_id: number) {
    return this.findByRestaurantLoader.load(restaurant_id);
  }
}

export default CookingStyle;
