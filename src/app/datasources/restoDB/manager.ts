import CoreDatamapper from "./coreDataMapper";
import { Manager as IManager } from "../../types";

class Manager extends CoreDatamapper<IManager> {
  tableName = "manager";
  defaultOrderBy = "lastname";
}

export default Manager;
