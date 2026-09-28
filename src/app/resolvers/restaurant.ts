import { restoDB } from "../..";
import { Manager, Restaurant, City, Style } from "../types";

const resolver = {
  manager: (parent: Restaurant): Promise<Manager | null> => {
    const manager = restoDB.manager.findByPk(parent.manager_id);
    return manager;
  },
};

export default resolver;
