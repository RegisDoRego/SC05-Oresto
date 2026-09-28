import { restoDB } from "../..";
import { Restaurant, CookingStyle } from "../types";

const resolver = {
  cooking_style: (parent: Restaurant): Promise<CookingStyle | null> => {
    const cookingStyle = restoDB.cookingStyle.findByPk(parent.cooking_style_id);
    return cookingStyle;
  },
};

export default resolver;