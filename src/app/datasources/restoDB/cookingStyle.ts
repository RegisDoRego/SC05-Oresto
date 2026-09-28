import CoreDatamapper from "./coreDataMapper";
import { DBConfig, CookingStyle as ICookingStyle } from "../../types";
import DataLoader from "dataloader";

class CookingStyle extends CoreDatamapper<ICookingStyle> {
  tableName = "cooking_style";

  async findByRestaurant(restaurant_id: number) {
    const preparedQuery = {
      text: `SELECT cs.* FROM ${this.tableName} cs
      JOIN restaurant_has_cooking_style rcs ON rcs.cooking_style_id = cs.id
      WHERE rcs.restaurant_id = $1`,
      values: [restaurant_id],
    };
    const results = await this.client.query(preparedQuery);
    return results.rows;
  }
}

export default CookingStyle;
