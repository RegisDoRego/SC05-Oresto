import { restoDB } from "../../index";
import { Manager, MutationArgs } from "../types";

const resolver = {
  createManager: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<Manager | null> => {
    const newManager = restoDB.manager.create(data);
    return newManager;
  },
  updateManager: (
    _: undefined,
    { id, data }: MutationArgs,
  ): Promise<Manager | null> => {
    const updatedManager = restoDB.manager.update(id, data);
    return updatedManager;
  },
  deleteManager: (_: undefined, { id }: MutationArgs): Promise<Boolean> => {
    const isDeleted = restoDB.manager.delete(id);
    return isDeleted;
  },

  createCookingStyle: (
    _: undefined,
    { data }: MutationArgs,
  ): Promise<Manager | null> => {
    const newCookingStyle = restoDB.cookingStyle.create(data);
    return newCookingStyle;
  },
};

export default resolver;
